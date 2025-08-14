var ji1 = E((os0) => {
    Object.defineProperty(os0, "__esModule", {
        value: !0
    });
    os0.UrlConfiguration = void 0;
    var gV1 = lB1(),
        ry9 = {
            [gV1.Endpoint._initialize]: "i",
            [gV1.Endpoint._rgstr]: "e",
            [gV1.Endpoint._download_config_specs]: "d"
        };
    class rs0 {
        constructor(A, B, Q, Z) {
            if (this.customUrl = null, this.fallbackUrls = null, this.endpoint = A, this.endpointDnsKey = ry9[A], B) this.customUrl = B;
            if (!B && Q) this.customUrl = Q.endsWith("/") ? `${Q}${A}` : `${Q}/${A}`;
            if (Z) this.fallbackUrls = Z;
            let D = gV1.NetworkDefault[A];
            this.defaultUrl = `${D}/${A}`
        }
        getUrl() {
            var A;
            return (A = this.customUrl) !== null && A !== void 0 ? A : this.defaultUrl
        }
    }
    os0.UrlConfiguration = rs0
});