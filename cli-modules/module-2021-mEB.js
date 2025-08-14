var mEB = E((a18) => {
    var H3 = xU0(),
        uEB = vU0(),
        n18 = hU0();
    a18.implementation = class A {
        constructor(B, [Q, Z]) {
            let D = null;
            if (Z !== void 0) {
                if (D = H3.basicURLParse(Z), D === null) throw new TypeError(`Invalid base URL: ${Z}`)
            }
            let G = H3.basicURLParse(Q, {
                baseURL: D
            });
            if (G === null) throw new TypeError(`Invalid URL: ${Q}`);
            let F = G.query !== null ? G.query : "";
            this._url = G, this._query = n18.createImpl(B, [F], {
                doNotStripQMark: !0
            }), this._query._url = this
        }
        static parse(B, Q, Z) {
            try {
                return new A(B, [Q, Z])
            } catch {
                return null
            }
        }
        static canParse(B, Q) {
            let Z = null;
            if (Q !== void 0) {
                if (Z = H3.basicURLParse(Q), Z === null) return !1
            }
            if (H3.basicURLParse(B, {
                    baseURL: Z
                }) === null) return !1;
            return !0
        }
        get href() {
            return H3.serializeURL(this._url)
        }
        set href(B) {
            let Q = H3.basicURLParse(B);
            if (Q === null) throw new TypeError(`Invalid URL: ${B}`);
            this._url = Q, this._query._list.splice(0);
            let {
                query: Z
            } = Q;
            if (Z !== null) this._query._list = uEB.parseUrlencodedString(Z)
        }
        get origin() {
            return H3.serializeURLOrigin(this._url)
        }
        get protocol() {
            return `${this._url.scheme}:`
        }
        set protocol(B) {
            H3.basicURLParse(`${B}:`, {
                url: this._url,
                stateOverride: "scheme start"
            })
        }
        get username() {
            return this._url.username
        }
        set username(B) {
            if (H3.cannotHaveAUsernamePasswordPort(this._url)) return;
            H3.setTheUsername(this._url, B)
        }
        get password() {
            return this._url.password
        }
        set password(B) {
            if (H3.cannotHaveAUsernamePasswordPort(this._url)) return;
            H3.setThePassword(this._url, B)
        }
        get host() {
            let B = this._url;
            if (B.host === null) return "";
            if (B.port === null) return H3.serializeHost(B.host);
            return `${H3.serializeHost(B.host)}:${H3.serializeInteger(B.port)}`
        }
        set host(B) {
            if (H3.hasAnOpaquePath(this._url)) return;
            H3.basicURLParse(B, {
                url: this._url,
                stateOverride: "host"
            })
        }
        get hostname() {
            if (this._url.host === null) return "";
            return H3.serializeHost(this._url.host)
        }
        set hostname(B) {
            if (H3.hasAnOpaquePath(this._url)) return;
            H3.basicURLParse(B, {
                url: this._url,
                stateOverride: "hostname"
            })
        }
        get port() {
            if (this._url.port === null) return "";
            return H3.serializeInteger(this._url.port)
        }
        set port(B) {
            if (H3.cannotHaveAUsernamePasswordPort(this._url)) return;
            if (B === "") this._url.port = null;
            else H3.basicURLParse(B, {
                url: this._url,
                stateOverride: "port"
            })
        }
        get pathname() {
            return H3.serializePath(this._url)
        }
        set pathname(B) {
            if (H3.hasAnOpaquePath(this._url)) return;
            this._url.path = [], H3.basicURLParse(B, {
                url: this._url,
                stateOverride: "path start"
            })
        }
        get search() {
            if (this._url.query === null || this._url.query === "") return "";
            return `?${this._url.query}`
        }
        set search(B) {
            let Q = this._url;
            if (B === "") {
                Q.query = null, this._query._list = [];
                return
            }
            let Z = B[0] === "?" ? B.substring(1) : B;
            Q.query = "", H3.basicURLParse(Z, {
                url: Q,
                stateOverride: "query"
            }), this._query._list = uEB.parseUrlencodedString(Z)
        }
        get searchParams() {
            return this._query
        }
        get hash() {
            if (this._url.fragment === null || this._url.fragment === "") return "";
            return `#${this._url.fragment}`
        }
        set hash(B) {
            if (B === "") {
                this._url.fragment = null;
                return
            }
            let Q = B[0] === "#" ? B.substring(1) : B;
            this._url.fragment = "", H3.basicURLParse(Q, {
                url: this._url,
                stateOverride: "fragment"
            })
        }
        toJSON() {
            return this.href
        }
    }
});