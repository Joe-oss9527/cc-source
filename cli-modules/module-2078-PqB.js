var PqB = E((T11) => {
    var JS = T11 && T11.__classPrivateFieldGet || function(A, B, Q, Z) {
            if (Q === "a" && !Z) throw new TypeError("Private accessor was defined without a getter");
            if (typeof B === "function" ? A !== B || !Z : !B.has(A)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
            return Q === "m" ? Z : Q === "a" ? Z.call(A) : Z ? Z.value : B.get(A)
        },
        P$, ew0, RqB, OqB, px1, A$0;
    Object.defineProperty(T11, "__esModule", {
        value: !0
    });
    T11.DefaultAwsSecurityCredentialsSupplier = void 0;
    class TqB {
        constructor(A) {
            P$.add(this), this.regionUrl = A.regionUrl, this.securityCredentialsUrl = A.securityCredentialsUrl, this.imdsV2SessionTokenUrl = A.imdsV2SessionTokenUrl, this.additionalGaxiosOptions = A.additionalGaxiosOptions
        }
        async getAwsRegion(A) {
            if (JS(this, P$, "a", px1)) return JS(this, P$, "a", px1);
            let B = {};
            if (!JS(this, P$, "a", px1) && this.imdsV2SessionTokenUrl) B["x-aws-ec2-metadata-token"] = await JS(this, P$, "m", ew0).call(this, A.transporter);
            if (!this.regionUrl) throw new Error('Unable to determine AWS region due to missing "options.credential_source.region_url"');
            let Q = {
                    ...this.additionalGaxiosOptions,
                    url: this.regionUrl,
                    method: "GET",
                    responseType: "text",
                    headers: B
                },
                Z = await A.transporter.request(Q);
            return Z.data.substr(0, Z.data.length - 1)
        }
        async getAwsSecurityCredentials(A) {
            if (JS(this, P$, "a", A$0)) return JS(this, P$, "a", A$0);
            let B = {};
            if (this.imdsV2SessionTokenUrl) B["x-aws-ec2-metadata-token"] = await JS(this, P$, "m", ew0).call(this, A.transporter);
            let Q = await JS(this, P$, "m", RqB).call(this, B, A.transporter),
                Z = await JS(this, P$, "m", OqB).call(this, Q, B, A.transporter);
            return {
                accessKeyId: Z.AccessKeyId,
                secretAccessKey: Z.SecretAccessKey,
                token: Z.Token
            }
        }
    }
    T11.DefaultAwsSecurityCredentialsSupplier = TqB;
    P$ = new WeakSet, ew0 = async function A(B) {
        let Q = {
            ...this.additionalGaxiosOptions,
            url: this.imdsV2SessionTokenUrl,
            method: "PUT",
            responseType: "text",
            headers: {
                "x-aws-ec2-metadata-token-ttl-seconds": "300"
            }
        };
        return (await B.request(Q)).data
    }, RqB = async function A(B, Q) {
        if (!this.securityCredentialsUrl) throw new Error('Unable to determine AWS role name due to missing "options.credential_source.url"');
        let Z = {
            ...this.additionalGaxiosOptions,
            url: this.securityCredentialsUrl,
            method: "GET",
            responseType: "text",
            headers: B
        };
        return (await Q.request(Z)).data
    }, OqB = async function A(B, Q, Z) {
        return (await Z.request({
            ...this.additionalGaxiosOptions,
            url: `${this.securityCredentialsUrl}/${B}`,
            responseType: "json",
            headers: Q
        })).data
    }, px1 = function A() {
        return process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || null
    }, A$0 = function A() {
        if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY) return {
            accessKeyId: process.env.AWS_ACCESS_KEY_ID,
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
            token: process.env.AWS_SESSION_TOKEN
        };
        return null
    }
});