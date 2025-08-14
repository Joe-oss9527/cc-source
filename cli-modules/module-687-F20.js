var F20 = E((dbQ, HQ) => {
    var JbQ = tQ1(),
        OkA = yQ1(),
        XbQ = jn(),
        VbQ = YTA(),
        KbQ = yn(),
        CbQ = e00(),
        HbQ = PTA(),
        zbQ = vTA(),
        TkA = E5(),
        Jw1 = e4(),
        {
            InvalidArgumentError: Ww1
        } = TkA,
        Ba = PPA(),
        EbQ = _Q1(),
        UbQ = MA0(),
        wbQ = KSA(),
        $bQ = OA0(),
        qbQ = KA0(),
        NbQ = wU1(),
        {
            getGlobalDispatcher: PkA,
            setGlobalDispatcher: LbQ
        } = PU1(),
        MbQ = SU1(),
        RbQ = WU1(),
        ObQ = JU1();
    Object.assign(OkA.prototype, Ba);
    dbQ.Dispatcher = OkA;
    dbQ.Client = JbQ;
    dbQ.Pool = XbQ;
    dbQ.BalancedPool = VbQ;
    dbQ.Agent = KbQ;
    dbQ.ProxyAgent = CbQ;
    dbQ.EnvHttpProxyAgent = HbQ;
    dbQ.RetryAgent = zbQ;
    dbQ.RetryHandler = NbQ;
    dbQ.DecoratorHandler = MbQ;
    dbQ.RedirectHandler = RbQ;
    dbQ.createRedirectInterceptor = ObQ;
    dbQ.interceptors = {
        redirect: $SA(),
        retry: NSA(),
        dump: RSA(),
        dns: jSA()
    };
    dbQ.buildConnector = EbQ;
    dbQ.errors = TkA;
    dbQ.util = {
        parseHeaders: Jw1.parseHeaders,
        headerNameToString: Jw1.headerNameToString
    };

    function y41(A) {
        return (B, Q, Z) => {
            if (typeof Q === "function") Z = Q, Q = null;
            if (!B || typeof B !== "string" && typeof B !== "object" && !(B instanceof URL)) throw new Ww1("invalid url");
            if (Q != null && typeof Q !== "object") throw new Ww1("invalid opts");
            if (Q && Q.path != null) {
                if (typeof Q.path !== "string") throw new Ww1("invalid opts.path");
                let F = Q.path;
                if (!Q.path.startsWith("/")) F = `/${F}`;
                B = new URL(Jw1.parseOrigin(B).origin + F)
            } else {
                if (!Q) Q = typeof B === "object" ? B : {};
                B = Jw1.parseURL(B)
            }
            let {
                agent: D,
                dispatcher: G = PkA()
            } = Q;
            if (D) throw new Ww1("unsupported opts.agent. Did you mean opts.client?");
            return A.call(G, {
                ...Q,
                origin: B.origin,
                path: B.search ? `${B.pathname}${B.search}` : B.pathname,
                method: Q.method || (Q.body ? "PUT" : "GET")
            }, Z)
        }
    }
    dbQ.setGlobalDispatcher = LbQ;
    dbQ.getGlobalDispatcher = PkA;
    var TbQ = z41().fetch;
    dbQ.fetch = async function A(B, Q = void 0) {
        try {
            return await TbQ(B, Q)
        } catch (Z) {
            if (Z && typeof Z === "object") Error.captureStackTrace(Z);
            throw Z
        }
    };
    dbQ.Headers = eh().Headers;
    dbQ.Response = C41().Response;
    dbQ.Request = dn().Request;
    dbQ.FormData = gQ1().FormData;
    dbQ.File = globalThis.File ?? W1("node:buffer").File;
    dbQ.FileReader = ijA().FileReader;
    var {
        setGlobalOrigin: PbQ,
        getGlobalOrigin: SbQ
    } = J00();
    dbQ.setGlobalOrigin = PbQ;
    dbQ.getGlobalOrigin = SbQ;
    var {
        CacheStorage: jbQ
    } = ByA(), {
        kConstruct: ybQ
    } = sU1();
    dbQ.caches = new jbQ(ybQ);
    var {
        deleteCookie: kbQ,
        getCookies: _bQ,
        getSetCookies: xbQ,
        setCookie: vbQ
    } = KyA();
    dbQ.deleteCookie = kbQ;
    dbQ.getCookies = _bQ;
    dbQ.getSetCookies = xbQ;
    dbQ.setCookie = vbQ;
    var {
        parseMIMEType: bbQ,
        serializeAMimeType: fbQ
    } = qV();
    dbQ.parseMIMEType = bbQ;
    dbQ.serializeAMimeType = fbQ;
    var {
        CloseEvent: hbQ,
        ErrorEvent: gbQ,
        MessageEvent: ubQ
    } = sn();
    dbQ.WebSocket = XkA().WebSocket;
    dbQ.CloseEvent = hbQ;
    dbQ.ErrorEvent = gbQ;
    dbQ.MessageEvent = ubQ;
    dbQ.request = y41(Ba.request);
    dbQ.stream = y41(Ba.stream);
    dbQ.pipeline = y41(Ba.pipeline);
    dbQ.connect = y41(Ba.connect);
    dbQ.upgrade = y41(Ba.upgrade);
    dbQ.MockClient = UbQ;
    dbQ.MockPool = $bQ;
    dbQ.MockAgent = wbQ;
    dbQ.mockErrors = qbQ;
    var {
        EventSource: mbQ
    } = RkA();
    dbQ.EventSource = mbQ
});