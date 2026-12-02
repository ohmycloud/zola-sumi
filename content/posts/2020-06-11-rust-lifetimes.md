+++
title = "Rust 生命周期"
date = 2020-06-11
[taxonomies]
categories = ["技术"]
tags = ["Rust"]
+++

Rust 的生命周期（Lifetimes）用来确保引用在有效期内不会悬垂。

```rust
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}

fn main() {
    let a = String::from("zola-sumi");
    let b = "rust";
    println!("{}", longest(a.as_str(), b));
}
```

> 生命周期标注并不会改变任何引用的实际存活时间，它们只用来描述多个引用之间的关系。
