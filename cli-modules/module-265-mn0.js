var mn0 = E((ap8, un0) => {
    var VP9 = vn0(),
        bn0 = $p1(),
        hn0;
    try {
        hn0 = [].__proto__ === Array.prototype
    } catch (A) {
        if (!A || typeof A !== "object" || !("code" in A) || A.code !== "ERR_PROTO_ACCESS") throw A
    }
    var Rp1 = !!hn0 && bn0 && bn0(Object.prototype, "__proto__"),
        gn0 = Object,
        fn0 = gn0.getPrototypeOf;
    un0.exports = Rp1 && typeof Rp1.get === "function" ? VP9([Rp1.get]) : typeof fn0 === "function" ? function A(B) {
        return fn0(B == null ? B : gn0(B))
    } : !1
});