var cM = E((gwB) => {
    Object.defineProperty(gwB, "__esModule", {
        value: !0
    });
    gwB.AuthClient = gwB.DEFAULT_EAGER_REFRESH_THRESHOLD_MILLIS = gwB.DEFAULT_UNIVERSE = void 0;
    var w28 = W1("events"),
        bwB = N$(),
        fwB = hD1(),
        $28 = Yv();
    gwB.DEFAULT_UNIVERSE = "googleapis.com";
    gwB.DEFAULT_EAGER_REFRESH_THRESHOLD_MILLIS = 300000;
    class hwB extends w28.EventEmitter {
        constructor(A = {}) {
            var B, Q, Z, D, G;
            super();
            this.credentials = {}, this.eagerRefreshThresholdMillis = gwB.DEFAULT_EAGER_REFRESH_THRESHOLD_MILLIS, this.forceRefreshOnFailure = !1, this.universeDomain = gwB.DEFAULT_UNIVERSE;
            let F = $28.originalOrCamelOptions(A);
            if (this.apiKey = A.apiKey, this.projectId = (B = F.get("project_id")) !== null && B !== void 0 ? B : null, this.quotaProjectId = F.get("quota_project_id"), this.credentials = (Q = F.get("credentials")) !== null && Q !== void 0 ? Q : {}, this.universeDomain = (Z = F.get("universe_domain")) !== null && Z !== void 0 ? Z : gwB.DEFAULT_UNIVERSE, this.transporter = (D = A.transporter) !== null && D !== void 0 ? D : new fwB.DefaultTransporter, A.transporterOptions) this.transporter.defaults = A.transporterOptions;
            if (A.eagerRefreshThresholdMillis) this.eagerRefreshThresholdMillis = A.eagerRefreshThresholdMillis;
            this.forceRefreshOnFailure = (G = A.forceRefreshOnFailure) !== null && G !== void 0 ? G : !1
        }
        get gaxios() {
            if (this.transporter instanceof bwB.Gaxios) return this.transporter;
            else if (this.transporter instanceof fwB.DefaultTransporter) return this.transporter.instance;
            else if ("instance" in this.transporter && this.transporter.instance instanceof bwB.Gaxios) return this.transporter.instance;
            return null
        }
        setCredentials(A) {
            this.credentials = A
        }
        addSharedMetadataHeaders(A) {
            if (!A["x-goog-user-project"] && this.quotaProjectId) A["x-goog-user-project"] = this.quotaProjectId;
            return A
        }
        static get RETRY_CONFIG() {
            return {
                retry: !0,
                retryConfig: {
                    httpMethodsToRetry: ["GET", "PUT", "POST", "HEAD", "OPTIONS", "DELETE"]
                }
            }
        }
    }
    gwB.AuthClient = hwB
});