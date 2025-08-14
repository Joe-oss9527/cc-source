var B$0 = E((P11) => {
    var K98 = P11 && P11.__classPrivateFieldGet || function(A, B, Q, Z) {
            if (Q === "a" && !Z) throw new TypeError("Private accessor was defined without a getter");
            if (typeof B === "function" ? A !== B || !Z : !B.has(A)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
            return Q === "m" ? Z : Q === "a" ? Z.call(A) : Z ? Z.value : B.get(A)
        },
        ix1, jqB;
    Object.defineProperty(P11, "__esModule", {
        value: !0
    });
    P11.AwsClient = void 0;
    var C98 = tw0(),
        H98 = Jv(),
        z98 = PqB(),
        SqB = Yv();
    class iD1 extends H98.BaseExternalAccountClient {
        constructor(A, B) {
            super(A, B);
            let Q = SqB.originalOrCamelOptions(A),
                Z = Q.get("credential_source"),
                D = Q.get("aws_security_credentials_supplier");
            if (!Z && !D) throw new Error("A credential source or AWS security credentials supplier must be specified.");
            if (Z && D) throw new Error("Only one of credential source or AWS security credentials supplier can be specified.");
            if (D) this.awsSecurityCredentialsSupplier = D, this.regionalCredVerificationUrl = K98(ix1, ix1, "f", jqB), this.credentialSourceType = "programmatic";
            else {
                let G = SqB.originalOrCamelOptions(Z);
                this.environmentId = G.get("environment_id");
                let F = G.get("region_url"),
                    I = G.get("url"),
                    Y = G.get("imdsv2_session_token_url");
                this.awsSecurityCredentialsSupplier = new z98.DefaultAwsSecurityCredentialsSupplier({
                    regionUrl: F,
                    securityCredentialsUrl: I,
                    imdsV2SessionTokenUrl: Y
                }), this.regionalCredVerificationUrl = G.get("regional_cred_verification_url"), this.credentialSourceType = "aws", this.validateEnvironmentId()
            }
            this.awsRequestSigner = null, this.region = ""
        }
        validateEnvironmentId() {
            var A;
            let B = (A = this.environmentId) === null || A === void 0 ? void 0 : A.match(/^(aws)(\d+)$/);
            if (!B || !this.regionalCredVerificationUrl) throw new Error('No valid AWS "credential_source" provided');
            else if (parseInt(B[2], 10) !== 1) throw new Error(`aws version "${B[2]}" is not supported in the current build.`)
        }
        async retrieveSubjectToken() {
            if (!this.awsRequestSigner) this.region = await this.awsSecurityCredentialsSupplier.getAwsRegion(this.supplierContext), this.awsRequestSigner = new C98.AwsRequestSigner(async () => {
                return this.awsSecurityCredentialsSupplier.getAwsSecurityCredentials(this.supplierContext)
            }, this.region);
            let A = await this.awsRequestSigner.getRequestOptions({
                    ...ix1.RETRY_CONFIG,
                    url: this.regionalCredVerificationUrl.replace("{region}", this.region),
                    method: "POST"
                }),
                B = [],
                Q = Object.assign({
                    "x-goog-cloud-target-resource": this.audience
                }, A.headers);
            for (let Z in Q) B.push({
                key: Z,
                value: Q[Z]
            });
            return encodeURIComponent(JSON.stringify({
                url: A.url,
                method: A.method,
                headers: B
            }))
        }
    }
    P11.AwsClient = iD1;
    ix1 = iD1;
    jqB = {
        value: "https://sts.{region}.amazonaws.com?Action=GetCallerIdentity&Version=2011-06-15"
    };
    iD1.AWS_EC2_METADATA_IPV4_ADDRESS = "169.254.169.254";
    iD1.AWS_EC2_METADATA_IPV6_ADDRESS = "fd00:ec2::254"
});