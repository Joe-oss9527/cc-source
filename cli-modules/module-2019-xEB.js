var xEB = E((f18) => {
    var bU0 = vU0();
    f18.implementation = class A {
        constructor(B, Q, {
            doNotStripQMark: Z = !1
        }) {
            let D = Q[0];
            if (this._list = [], this._url = null, !Z && typeof D === "string" && D[0] === "?") D = D.slice(1);
            if (Array.isArray(D))
                for (let G of D) {
                    if (G.length !== 2) throw new TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence's element does not contain exactly two elements.");
                    this._list.push([G[0], G[1]])
                } else if (typeof D === "object" && Object.getPrototypeOf(D) === null)
                    for (let G of Object.keys(D)) {
                        let F = D[G];
                        this._list.push([G, F])
                    } else this._list = bU0.parseUrlencodedString(D)
        }
        _updateSteps() {
            if (this._url !== null) {
                let B = bU0.serializeUrlencoded(this._list);
                if (B === "") B = null;
                this._url._url.query = B
            }
        }
        get size() {
            return this._list.length
        }
        append(B, Q) {
            this._list.push([B, Q]), this._updateSteps()
        }
        delete(B, Q) {
            let Z = 0;
            while (Z < this._list.length)
                if (this._list[Z][0] === B && (Q === void 0 || this._list[Z][1] === Q)) this._list.splice(Z, 1);
                else Z++;
            this._updateSteps()
        }
        get(B) {
            for (let Q of this._list)
                if (Q[0] === B) return Q[1];
            return null
        }
        getAll(B) {
            let Q = [];
            for (let Z of this._list)
                if (Z[0] === B) Q.push(Z[1]);
            return Q
        }
        has(B, Q) {
            for (let Z of this._list)
                if (Z[0] === B && (Q === void 0 || Z[1] === Q)) return !0;
            return !1
        }
        set(B, Q) {
            let Z = !1,
                D = 0;
            while (D < this._list.length)
                if (this._list[D][0] === B)
                    if (Z) this._list.splice(D, 1);
                    else Z = !0, this._list[D][1] = Q, D++;
            else D++;
            if (!Z) this._list.push([B, Q]);
            this._updateSteps()
        }
        sort() {
            this._list.sort((B, Q) => {
                if (B[0] < Q[0]) return -1;
                if (B[0] > Q[0]) return 1;
                return 0
            }), this._updateSteps()
        } [Symbol.iterator]() {
            return this._list[Symbol.iterator]()
        }
        toString() {
            return bU0.serializeUrlencoded(this._list)
        }
    }
});