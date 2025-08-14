var ijA = E((a45, pjA) => {
    var {
        staticPropertyDescriptors: ln,
        readOperation: nU1,
        fireAProgressEvent: cjA
    } = djA(), {
        kState: Qg,
        kError: ljA,
        kResult: aU1,
        kEvents: U5,
        kAborted: s_Q
    } = iA0(), {
        webidl: F3
    } = LY(), {
        kEnumerableProperty: MV
    } = e4();
    class c5 extends EventTarget {
        constructor() {
            super();
            this[Qg] = "empty", this[aU1] = null, this[ljA] = null, this[U5] = {
                loadend: null,
                error: null,
                abort: null,
                load: null,
                progress: null,
                loadstart: null
            }
        }
        readAsArrayBuffer(A) {
            F3.brandCheck(this, c5), F3.argumentLengthCheck(arguments, 1, "FileReader.readAsArrayBuffer"), A = F3.converters.Blob(A, {
                strict: !1
            }), nU1(this, A, "ArrayBuffer")
        }
        readAsBinaryString(A) {
            F3.brandCheck(this, c5), F3.argumentLengthCheck(arguments, 1, "FileReader.readAsBinaryString"), A = F3.converters.Blob(A, {
                strict: !1
            }), nU1(this, A, "BinaryString")
        }
        readAsText(A, B = void 0) {
            if (F3.brandCheck(this, c5), F3.argumentLengthCheck(arguments, 1, "FileReader.readAsText"), A = F3.converters.Blob(A, {
                    strict: !1
                }), B !== void 0) B = F3.converters.DOMString(B, "FileReader.readAsText", "encoding");
            nU1(this, A, "Text", B)
        }
        readAsDataURL(A) {
            F3.brandCheck(this, c5), F3.argumentLengthCheck(arguments, 1, "FileReader.readAsDataURL"), A = F3.converters.Blob(A, {
                strict: !1
            }), nU1(this, A, "DataURL")
        }
        abort() {
            if (this[Qg] === "empty" || this[Qg] === "done") {
                this[aU1] = null;
                return
            }
            if (this[Qg] === "loading") this[Qg] = "done", this[aU1] = null;
            if (this[s_Q] = !0, cjA("abort", this), this[Qg] !== "loading") cjA("loadend", this)
        }
        get readyState() {
            switch (F3.brandCheck(this, c5), this[Qg]) {
                case "empty":
                    return this.EMPTY;
                case "loading":
                    return this.LOADING;
                case "done":
                    return this.DONE
            }
        }
        get result() {
            return F3.brandCheck(this, c5), this[aU1]
        }
        get error() {
            return F3.brandCheck(this, c5), this[ljA]
        }
        get onloadend() {
            return F3.brandCheck(this, c5), this[U5].loadend
        }
        set onloadend(A) {
            if (F3.brandCheck(this, c5), this[U5].loadend) this.removeEventListener("loadend", this[U5].loadend);
            if (typeof A === "function") this[U5].loadend = A, this.addEventListener("loadend", A);
            else this[U5].loadend = null
        }
        get onerror() {
            return F3.brandCheck(this, c5), this[U5].error
        }
        set onerror(A) {
            if (F3.brandCheck(this, c5), this[U5].error) this.removeEventListener("error", this[U5].error);
            if (typeof A === "function") this[U5].error = A, this.addEventListener("error", A);
            else this[U5].error = null
        }
        get onloadstart() {
            return F3.brandCheck(this, c5), this[U5].loadstart
        }
        set onloadstart(A) {
            if (F3.brandCheck(this, c5), this[U5].loadstart) this.removeEventListener("loadstart", this[U5].loadstart);
            if (typeof A === "function") this[U5].loadstart = A, this.addEventListener("loadstart", A);
            else this[U5].loadstart = null
        }
        get onprogress() {
            return F3.brandCheck(this, c5), this[U5].progress
        }
        set onprogress(A) {
            if (F3.brandCheck(this, c5), this[U5].progress) this.removeEventListener("progress", this[U5].progress);
            if (typeof A === "function") this[U5].progress = A, this.addEventListener("progress", A);
            else this[U5].progress = null
        }
        get onload() {
            return F3.brandCheck(this, c5), this[U5].load
        }
        set onload(A) {
            if (F3.brandCheck(this, c5), this[U5].load) this.removeEventListener("load", this[U5].load);
            if (typeof A === "function") this[U5].load = A, this.addEventListener("load", A);
            else this[U5].load = null
        }
        get onabort() {
            return F3.brandCheck(this, c5), this[U5].abort
        }
        set onabort(A) {
            if (F3.brandCheck(this, c5), this[U5].abort) this.removeEventListener("abort", this[U5].abort);
            if (typeof A === "function") this[U5].abort = A, this.addEventListener("abort", A);
            else this[U5].abort = null
        }
    }
    c5.EMPTY = c5.prototype.EMPTY = 0;
    c5.LOADING = c5.prototype.LOADING = 1;
    c5.DONE = c5.prototype.DONE = 2;
    Object.defineProperties(c5.prototype, {
        EMPTY: ln,
        LOADING: ln,
        DONE: ln,
        readAsArrayBuffer: MV,
        readAsBinaryString: MV,
        readAsText: MV,
        readAsDataURL: MV,
        abort: MV,
        readyState: MV,
        result: MV,
        error: MV,
        onloadstart: MV,
        onprogress: MV,
        onload: MV,
        onabort: MV,
        onerror: MV,
        onloadend: MV,
        [Symbol.toStringTag]: {
            value: "FileReader",
            writable: !1,
            enumerable: !1,
            configurable: !0
        }
    });
    Object.defineProperties(c5, {
        EMPTY: ln,
        LOADING: ln,
        DONE: ln
    });
    pjA.exports = {
        FileReader: c5
    }
});