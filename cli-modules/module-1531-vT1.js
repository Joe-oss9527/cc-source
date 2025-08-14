var vT1 = E((uc2) => {
    Object.defineProperty(uc2, "__esModule", {
        value: !0
    });
    uc2.ExactPredicate = uc2.PatternPredicate = void 0;
    var yF6 = /[\^$\\.+?()[\]{}|]/g;
    class eY0 {
        _matchAll;
        _regexp;
        constructor(A) {
            if (A === "*") this._matchAll = !0, this._regexp = /.*/;
            else this._matchAll = !1, this._regexp = new RegExp(eY0.escapePattern(A))
        }
        match(A) {
            if (this._matchAll) return !0;
            return this._regexp.test(A)
        }
        static escapePattern(A) {
            return `^${A.replace(yF6,"\\$&").replace("*",".*")}$`
        }
        static hasWildcard(A) {
            return A.includes("*")
        }
    }
    uc2.PatternPredicate = eY0;
    class gc2 {
        _matchAll;
        _pattern;
        constructor(A) {
            this._matchAll = A === void 0, this._pattern = A
        }
        match(A) {
            if (this._matchAll) return !0;
            if (A === this._pattern) return !0;
            return !1
        }
    }
    uc2.ExactPredicate = gc2
});