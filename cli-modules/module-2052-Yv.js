var Yv = E((Iv) => {
    var M$ = Iv && Iv.__classPrivateFieldGet || function(A, B, Q, Z) {
            if (Q === "a" && !Z) throw new TypeError("Private accessor was defined without a getter");
            if (typeof B === "function" ? A !== B || !Z : !B.has(A)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
            return Q === "m" ? Z : Q === "a" ? Z.call(A) : Z ? Z.value : B.get(A)
        },
        $11, IS, Vw0, Kw0;
    Object.defineProperty(Iv, "__esModule", {
        value: !0
    });
    Iv.LRUCache = void 0;
    Iv.snakeToCamel = xwB;
    Iv.originalOrCamelOptions = U28;

    function xwB(A) {
        return A.replace(/([_][^_])/g, (B) => B.slice(1).toUpperCase())
    }

    function U28(A) {
        function B(Q) {
            var Z;
            let D = A || {};
            return (Z = D[Q]) !== null && Z !== void 0 ? Z : D[xwB(Q)]
        }
        return {
            get: B
        }
    }
    class vwB {
        constructor(A) {
            $11.add(this), IS.set(this, new Map), this.capacity = A.capacity, this.maxAge = A.maxAge
        }
        set(A, B) {
            M$(this, $11, "m", Vw0).call(this, A, B), M$(this, $11, "m", Kw0).call(this)
        }
        get(A) {
            let B = M$(this, IS, "f").get(A);
            if (!B) return;
            return M$(this, $11, "m", Vw0).call(this, A, B.value), M$(this, $11, "m", Kw0).call(this), B.value
        }
    }
    Iv.LRUCache = vwB;
    IS = new WeakMap, $11 = new WeakSet, Vw0 = function A(B, Q) {
        M$(this, IS, "f").delete(B), M$(this, IS, "f").set(B, {
            value: Q,
            lastAccessed: Date.now()
        })
    }, Kw0 = function A() {
        let B = this.maxAge ? Date.now() - this.maxAge : 0,
            Q = M$(this, IS, "f").entries().next();
        while (!Q.done && (M$(this, IS, "f").size > this.capacity || Q.value[1].lastAccessed < B)) M$(this, IS, "f").delete(Q.value[0]), Q = M$(this, IS, "f").entries().next()
    }
});