var ByA = E((t45, AyA) => {
    var {
        kConstruct: w41
    } = sU1(), {
        Cache: oU1
    } = ejA(), {
        webidl: nW
    } = LY(), {
        kEnumerableProperty: $41
    } = e4();
    class Ik {
        #A = new Map;
        constructor() {
            if (arguments[0] !== w41) nW.illegalConstructor();
            nW.util.markAsUncloneable(this)
        }
        async match(A, B = {}) {
            if (nW.brandCheck(this, Ik), nW.argumentLengthCheck(arguments, 1, "CacheStorage.match"), A = nW.converters.RequestInfo(A), B = nW.converters.MultiCacheQueryOptions(B), B.cacheName != null) {
                if (this.#A.has(B.cacheName)) {
                    let Q = this.#A.get(B.cacheName);
                    return await new oU1(w41, Q).match(A, B)
                }
            } else
                for (let Q of this.#A.values()) {
                    let D = await new oU1(w41, Q).match(A, B);
                    if (D !== void 0) return D
                }
        }
        async has(A) {
            nW.brandCheck(this, Ik);
            let B = "CacheStorage.has";
            return nW.argumentLengthCheck(arguments, 1, B), A = nW.converters.DOMString(A, B, "cacheName"), this.#A.has(A)
        }
        async open(A) {
            nW.brandCheck(this, Ik);
            let B = "CacheStorage.open";
            if (nW.argumentLengthCheck(arguments, 1, B), A = nW.converters.DOMString(A, B, "cacheName"), this.#A.has(A)) {
                let Z = this.#A.get(A);
                return new oU1(w41, Z)
            }
            let Q = [];
            return this.#A.set(A, Q), new oU1(w41, Q)
        }
        async delete(A) {
            nW.brandCheck(this, Ik);
            let B = "CacheStorage.delete";
            return nW.argumentLengthCheck(arguments, 1, B), A = nW.converters.DOMString(A, B, "cacheName"), this.#A.delete(A)
        }
        async keys() {
            return nW.brandCheck(this, Ik), [...this.#A.keys()]
        }
    }
    Object.defineProperties(Ik.prototype, {
        [Symbol.toStringTag]: {
            value: "CacheStorage",
            configurable: !0
        },
        match: $41,
        has: $41,
        open: $41,
        delete: $41,
        keys: $41
    });
    AyA.exports = {
        CacheStorage: Ik
    }
});