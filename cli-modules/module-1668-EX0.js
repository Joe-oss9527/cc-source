var EX0 = E((eo2) => {
    Object.defineProperty(eo2, "__esModule", {
        value: !0
    });
    eo2.DEFAULT_PORT = void 0;
    eo2.setup = fz6;
    var so2 = DM(),
        CX0 = W1("dns"),
        yz6 = YJ0(),
        HX0 = b6(),
        zX0 = GJ(),
        kz6 = G7(),
        _z6 = b6(),
        zx = uV(),
        ro2 = W1("net"),
        xz6 = d31(),
        oo2 = ao2(),
        vz6 = "dns_resolver";

    function CM(A) {
        kz6.trace(_z6.LogVerbosity.DEBUG, vz6, A)
    }
    eo2.DEFAULT_PORT = 443;
    var bz6 = 30000;
    class to2 {
        constructor(A, B, Q) {
            var Z, D, G;
            if (this.target = A, this.listener = B, this.pendingLookupPromise = null, this.pendingTxtPromise = null, this.latestLookupResult = null, this.latestServiceConfig = null, this.latestServiceConfigError = null, this.continueResolving = !1, this.isNextResolutionTimerRunning = !1, this.isServiceConfigEnabled = !0, this.returnedIpResult = !1, this.alternativeResolver = new CX0.promises.Resolver, CM("Resolver constructed for target " + zx.uriToString(A)), A.authority) this.alternativeResolver.setServers([A.authority]);
            let F = zx.splitHostPort(A.path);
            if (F === null) this.ipResult = null, this.dnsHostname = null, this.port = null;
            else if (ro2.isIPv4(F.host) || ro2.isIPv6(F.host)) this.ipResult = [{
                addresses: [{
                    host: F.host,
                    port: (Z = F.port) !== null && Z !== void 0 ? Z : eo2.DEFAULT_PORT
                }]
            }], this.dnsHostname = null, this.port = null;
            else this.ipResult = null, this.dnsHostname = F.host, this.port = (D = F.port) !== null && D !== void 0 ? D : eo2.DEFAULT_PORT;
            if (this.percentage = Math.random() * 100, Q["grpc.service_config_disable_resolution"] === 1) this.isServiceConfigEnabled = !1;
            this.defaultResolutionError = {
                code: HX0.Status.UNAVAILABLE,
                details: `Name resolution failed for target ${zx.uriToString(this.target)}`,
                metadata: new zX0.Metadata
            };
            let I = {
                initialDelay: Q["grpc.initial_reconnect_backoff_ms"],
                maxDelay: Q["grpc.max_reconnect_backoff_ms"]
            };
            this.backoff = new xz6.BackoffTimeout(() => {
                if (this.continueResolving) this.startResolutionWithBackoff()
            }, I), this.backoff.unref(), this.minTimeBetweenResolutionsMs = (G = Q["grpc.dns_min_time_between_resolutions_ms"]) !== null && G !== void 0 ? G : bz6, this.nextResolutionTimer = setTimeout(() => {}, 0), clearTimeout(this.nextResolutionTimer)
        }
        startResolution() {
            if (this.ipResult !== null) {
                if (!this.returnedIpResult) CM("Returning IP address for target " + zx.uriToString(this.target)), setImmediate(() => {
                    this.listener.onSuccessfulResolution(this.ipResult, null, null, null, {})
                }), this.returnedIpResult = !0;
                this.backoff.stop(), this.backoff.reset(), this.stopNextResolutionTimer();
                return
            }
            if (this.dnsHostname === null) CM("Failed to parse DNS address " + zx.uriToString(this.target)), setImmediate(() => {
                this.listener.onError({
                    code: HX0.Status.UNAVAILABLE,
                    details: `Failed to parse DNS address ${zx.uriToString(this.target)}`,
                    metadata: new zX0.Metadata
                })
            }), this.stopNextResolutionTimer();
            else {
                if (this.pendingLookupPromise !== null) return;
                CM("Looking up DNS hostname " + this.dnsHostname), this.latestLookupResult = null;
                let A = this.dnsHostname;
                if (this.pendingLookupPromise = this.lookup(A), this.pendingLookupPromise.then((B) => {
                        if (this.pendingLookupPromise === null) return;
                        this.pendingLookupPromise = null, this.backoff.reset(), this.backoff.stop(), this.latestLookupResult = B.map((Z) => ({
                            addresses: [Z]
                        }));
                        let Q = "[" + B.map((Z) => Z.host + ":" + Z.port).join(",") + "]";
                        if (CM("Resolved addresses for target " + zx.uriToString(this.target) + ": " + Q), this.latestLookupResult.length === 0) {
                            this.listener.onError(this.defaultResolutionError);
                            return
                        }
                        this.listener.onSuccessfulResolution(this.latestLookupResult, this.latestServiceConfig, this.latestServiceConfigError, null, {})
                    }, (B) => {
                        if (this.pendingLookupPromise === null) return;
                        CM("Resolution error for target " + zx.uriToString(this.target) + ": " + B.message), this.pendingLookupPromise = null, this.stopNextResolutionTimer(), this.listener.onError(this.defaultResolutionError)
                    }), this.isServiceConfigEnabled && this.pendingTxtPromise === null) this.pendingTxtPromise = this.resolveTxt(A), this.pendingTxtPromise.then((B) => {
                    if (this.pendingTxtPromise === null) return;
                    this.pendingTxtPromise = null;
                    try {
                        this.latestServiceConfig = yz6.extractAndSelectServiceConfig(B, this.percentage)
                    } catch (Q) {
                        this.latestServiceConfigError = {
                            code: HX0.Status.UNAVAILABLE,
                            details: `Parsing service config failed with error ${Q.message}`,
                            metadata: new zX0.Metadata
                        }
                    }
                    if (this.latestLookupResult !== null) this.listener.onSuccessfulResolution(this.latestLookupResult, this.latestServiceConfig, this.latestServiceConfigError, null, {})
                }, (B) => {})
            }
        }
        async lookup(A) {
            if (oo2.GRPC_NODE_USE_ALTERNATIVE_RESOLVER) {
                CM("Using alternative DNS resolver.");
                let Q = await Promise.allSettled([this.alternativeResolver.resolve4(A), this.alternativeResolver.resolve6(A)]);
                if (Q.every((Z) => Z.status === "rejected")) throw new Error(Q[0].reason);
                return Q.reduce((Z, D) => {
                    return D.status === "fulfilled" ? [...Z, ...D.value] : Z
                }, []).map((Z) => ({
                    host: Z,
                    port: +this.port
                }))
            }
            return (await CX0.promises.lookup(A, {
                all: !0
            })).map((Q) => ({
                host: Q.address,
                port: +this.port
            }))
        }
        async resolveTxt(A) {
            if (oo2.GRPC_NODE_USE_ALTERNATIVE_RESOLVER) return CM("Using alternative DNS resolver."), this.alternativeResolver.resolveTxt(A);
            return CX0.promises.resolveTxt(A)
        }
        startNextResolutionTimer() {
            var A, B;
            clearTimeout(this.nextResolutionTimer), this.nextResolutionTimer = setTimeout(() => {
                if (this.stopNextResolutionTimer(), this.continueResolving) this.startResolutionWithBackoff()
            }, this.minTimeBetweenResolutionsMs), (B = (A = this.nextResolutionTimer).unref) === null || B === void 0 || B.call(A), this.isNextResolutionTimerRunning = !0
        }
        stopNextResolutionTimer() {
            clearTimeout(this.nextResolutionTimer), this.isNextResolutionTimerRunning = !1
        }
        startResolutionWithBackoff() {
            if (this.pendingLookupPromise === null) this.continueResolving = !1, this.backoff.runOnce(), this.startNextResolutionTimer(), this.startResolution()
        }
        updateResolution() {
            if (this.pendingLookupPromise === null)
                if (this.isNextResolutionTimerRunning || this.backoff.isRunning()) {
                    if (this.isNextResolutionTimerRunning) CM('resolution update delayed by "min time between resolutions" rate limit');
                    else CM("resolution update delayed by backoff timer until " + this.backoff.getEndTime().toISOString());
                    this.continueResolving = !0
                } else this.startResolutionWithBackoff()
        }
        destroy() {
            this.continueResolving = !1, this.backoff.reset(), this.backoff.stop(), this.stopNextResolutionTimer(), this.pendingLookupPromise = null, this.pendingTxtPromise = null, this.latestLookupResult = null, this.latestServiceConfig = null, this.latestServiceConfigError = null, this.returnedIpResult = !1
        }
        static getDefaultAuthority(A) {
            return A.path
        }
    }

    function fz6() {
        so2.registerResolver("dns", to2), so2.registerDefaultScheme("dns")
    }
});