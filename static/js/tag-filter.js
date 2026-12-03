(function () {
    function parseHex(code) {
        var cleaned = code.replace(/^#/, '');
        if (cleaned.length === 3) {
            cleaned = cleaned[0] + cleaned[0] + cleaned[1] + cleaned[1] + cleaned[2] + cleaned[2];
        }
        return [
            parseInt(cleaned.slice(0, 2), 16),
            parseInt(cleaned.slice(2, 4), 16),
            parseInt(cleaned.slice(4, 6), 16)
        ];
    }

    function toHex(rgb) {
        return '#' + rgb.map(function (n) {
            var clamped = Math.max(0, Math.min(255, Math.round(n)));
            var h = clamped.toString(16);
            return h.length === 1 ? '0' + h : h;
        }).join('');
    }

    function colorizeCloud(cloud, links) {
        if (!links.length) return;
        var startHex = cloud.getAttribute('data-color-start') || '#f8e0e6';
        cloud.style.setProperty('--tag-cloud-muted', startHex);
        var startColor = parseHex(startHex);
        var endColor = parseHex(cloud.getAttribute('data-color-end') || '#ff3333');
        var weights = links.map(function (el) {
            return parseFloat(el.getAttribute('rel')) || 0;
        });
        var lowest = Math.min.apply(null, weights);
        var highest = Math.max.apply(null, weights);
        var range = highest - lowest || 1;
        var incr = [
            (endColor[0] - startColor[0]) / range,
            (endColor[1] - startColor[1]) / range,
            (endColor[2] - startColor[2]) / range
        ];

        links.forEach(function (el, idx) {
            var w = weights[idx] - lowest;
            el.style.fontSize = '1em';
            el.style.color = toHex([
                startColor[0] + incr[0] * w,
                startColor[1] + incr[1] * w,
                startColor[2] + incr[2] * w
            ]);
        });
    }

    function init() {
        var cloud = document.getElementById('tag_cloud');
        var listings = document.getElementById('tag_listings');
        if (!cloud || !listings) return;

        var tagLinks = Array.prototype.slice.call(cloud.querySelectorAll('a[data-tag]'));
        var tagGroups = Array.prototype.slice.call(listings.querySelectorAll('.tag-group[data-tag]'));

        colorizeCloud(cloud, tagLinks);

        function getHashTag() {
            var raw = window.location.hash.replace(/^#/, '');
            if (!raw) return '';
            try {
                return decodeURIComponent(raw);
            } catch (e) {
                return raw;
            }
        }

        function getDefaultTag() {
            if (tagLinks.length > 0) {
                var bestLink = tagLinks[0];
                var bestCount = parseFloat(bestLink.getAttribute('rel')) || 0;
                for (var i = 1; i < tagLinks.length; i++) {
                    var count = parseFloat(tagLinks[i].getAttribute('rel')) || 0;
                    if (count > bestCount) {
                        bestCount = count;
                        bestLink = tagLinks[i];
                    }
                }
                return bestLink.getAttribute('data-tag') || '';
            }
            if (tagGroups.length > 0) {
                return tagGroups[0].getAttribute('data-tag') || '';
            }
            return '';
        }

        function applyFilter(tag) {
            var targetTag = tag;
            var hasMatch = targetTag && tagGroups.some(function (group) {
                return group.getAttribute('data-tag') === targetTag;
            });
            if (!hasMatch) {
                targetTag = getDefaultTag();
            }
            if (targetTag) {
                tagGroups.forEach(function (group) {
                    group.style.display = group.getAttribute('data-tag') === targetTag ? '' : 'none';
                });
                tagLinks.forEach(function (link) {
                    if (link.getAttribute('data-tag') === targetTag) {
                        link.classList.add('active');
                        link.classList.remove('inactive');
                    } else {
                        link.classList.remove('active');
                        link.classList.add('inactive');
                    }
                });
                return;
            }
            tagGroups.forEach(function (group) {
                group.style.display = '';
            });
            tagLinks.forEach(function (link) {
                link.classList.remove('active');
                link.classList.remove('inactive');
            });
        }

        function setHash(tag) {
            var targetHash = tag ? '#' + encodeURIComponent(tag) : '';
            if (window.history && window.history.pushState) {
                try {
                    var targetUrl = targetHash || (window.location.pathname + window.location.search);
                    window.history.pushState(null, '', targetUrl);
                    return;
                } catch (e) {}
            }
            window.location.hash = targetHash;
        }

        tagLinks.forEach(function (link) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                var tag = link.getAttribute('data-tag');
                setHash(tag);
                applyFilter(tag);
            });
        });

        window.addEventListener('hashchange', function () {
            applyFilter(getHashTag());
        });
        window.addEventListener('popstate', function () {
            applyFilter(getHashTag());
        });

        applyFilter(getHashTag());
    }

    if (document.getElementById('tag_cloud') && document.getElementById('tag_listings')) {
        init();
    } else if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
