var FzB = E((HB3, GzB) => {
    var {
        defineProperty: o_1,
        getOwnPropertyDescriptor: xa6,
        getOwnPropertyNames: va6
    } = Object, ba6 = Object.prototype.hasOwnProperty, h1 = (A, B) => o_1(A, "name", {
        value: B,
        configurable: !0
    }), fa6 = (A, B) => {
        for (var Q in B) o_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ha6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of va6(B))
                if (!ba6.call(A, D) && D !== Q) o_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = xa6(B, D)) || Z.enumerable
                })
        }
        return A
    }, ga6 = (A) => ha6(o_1({}, "__esModule", {
        value: !0
    }), A), cCB = {};
    fa6(cCB, {
        AccessDeniedException: () => pCB,
        ApplyGuardrailCommand: () => rHB,
        ApplyGuardrailRequestFilterSensitiveLog: () => YHB,
        AsyncInvokeOutputDataConfig: () => iE0,
        AsyncInvokeStatus: () => ra6,
        AsyncInvokeSummaryFilterSensitiveLog: () => DHB,
        BedrockRuntime: () => DzB,
        BedrockRuntimeClient: () => ZU0,
        BedrockRuntimeServiceException: () => tV,
        BidirectionalInputPayloadPartFilterSensitiveLog: () => fs6,
        BidirectionalOutputPayloadPartFilterSensitiveLog: () => gs6,
        CachePointType: () => Es6,
        ConflictException: () => sCB,
        ContentBlock: () => i_1,
        ContentBlockDelta: () => oE0,
        ContentBlockDeltaEventFilterSensitiveLog: () => HHB,
        ContentBlockDeltaFilterSensitiveLog: () => CHB,
        ContentBlockFilterSensitiveLog: () => WHB,
        ContentBlockStart: () => tE0,
        ConversationRole: () => Ms6,
        ConverseCommand: () => oHB,
        ConverseOutput: () => sE0,
        ConverseOutputFilterSensitiveLog: () => XHB,
        ConverseRequestFilterSensitiveLog: () => JHB,
        ConverseResponseFilterSensitiveLog: () => VHB,
        ConverseStreamCommand: () => tHB,
        ConverseStreamOutput: () => eE0,
        ConverseStreamOutputFilterSensitiveLog: () => bs6,
        ConverseStreamRequestFilterSensitiveLog: () => KHB,
        ConverseStreamResponseFilterSensitiveLog: () => zHB,
        DocumentFormat: () => Us6,
        DocumentSource: () => g_1,
        GetAsyncInvokeCommand: () => eHB,
        GetAsyncInvokeResponseFilterSensitiveLog: () => ZHB,
        GuardrailAction: () => Zs6,
        GuardrailContentBlock: () => h_1,
        GuardrailContentBlockFilterSensitiveLog: () => IHB,
        GuardrailContentFilterConfidence: () => Gs6,
        GuardrailContentFilterStrength: () => Fs6,
        GuardrailContentFilterType: () => Is6,
        GuardrailContentPolicyAction: () => Ds6,
        GuardrailContentQualifier: () => As6,
        GuardrailContentSource: () => Qs6,
        GuardrailContextualGroundingFilterType: () => Ws6,
        GuardrailContextualGroundingPolicyAction: () => Ys6,
        GuardrailConverseContentBlock: () => m_1,
        GuardrailConverseContentBlockFilterSensitiveLog: () => DU0,
        GuardrailConverseContentQualifier: () => $s6,
        GuardrailConverseImageBlockFilterSensitiveLog: () => ks6,
        GuardrailConverseImageFormat: () => ws6,
        GuardrailConverseImageSource: () => u_1,
        GuardrailConverseImageSourceFilterSensitiveLog: () => ys6,
        GuardrailImageBlockFilterSensitiveLog: () => js6,
        GuardrailImageFormat: () => ea6,
        GuardrailImageSource: () => f_1,
        GuardrailImageSourceFilterSensitiveLog: () => Ss6,
        GuardrailManagedWordType: () => Hs6,
        GuardrailOutputScope: () => Bs6,
        GuardrailPiiEntityType: () => Xs6,
        GuardrailSensitiveInformationPolicyAction: () => Js6,
        GuardrailStreamProcessingMode: () => Ts6,
        GuardrailTopicPolicyAction: () => Vs6,
        GuardrailTopicType: () => Ks6,
        GuardrailTrace: () => zs6,
        GuardrailWordPolicyAction: () => Cs6,
        ImageFormat: () => qs6,
        ImageSource: () => d_1,
        InternalServerException: () => iCB,
        InvokeModelCommand: () => AzB,
        InvokeModelRequestFilterSensitiveLog: () => EHB,
        InvokeModelResponseFilterSensitiveLog: () => UHB,
        InvokeModelWithBidirectionalStreamCommand: () => BzB,
        InvokeModelWithBidirectionalStreamInput: () => r_1,
        InvokeModelWithBidirectionalStreamInputFilterSensitiveLog: () => hs6,
        InvokeModelWithBidirectionalStreamOutput: () => AU0,
        InvokeModelWithBidirectionalStreamOutputFilterSensitiveLog: () => us6,
        InvokeModelWithBidirectionalStreamRequestFilterSensitiveLog: () => wHB,
        InvokeModelWithBidirectionalStreamResponseFilterSensitiveLog: () => $HB,
        InvokeModelWithResponseStreamCommand: () => QzB,
        InvokeModelWithResponseStreamRequestFilterSensitiveLog: () => qHB,
        InvokeModelWithResponseStreamResponseFilterSensitiveLog: () => NHB,
        ListAsyncInvokesCommand: () => VU0,
        ListAsyncInvokesResponseFilterSensitiveLog: () => GHB,
        MessageFilterSensitiveLog: () => t_1,
        ModelErrorException: () => eCB,
        ModelNotReadyException: () => AHB,
        ModelStreamErrorException: () => QHB,
        ModelTimeoutException: () => BHB,
        PayloadPartFilterSensitiveLog: () => ms6,
        PerformanceConfigLatency: () => Rs6,
        PromptVariableValues: () => nE0,
        ReasoningContentBlock: () => c_1,
        ReasoningContentBlockDelta: () => rE0,
        ReasoningContentBlockDeltaFilterSensitiveLog: () => vs6,
        ReasoningContentBlockFilterSensitiveLog: () => xs6,
        ReasoningTextBlockFilterSensitiveLog: () => _s6,
        ResourceNotFoundException: () => rCB,
        ResponseStream: () => BU0,
        ResponseStreamFilterSensitiveLog: () => ds6,
        ServiceQuotaExceededException: () => oCB,
        ServiceUnavailableException: () => tCB,
        SortAsyncInvocationBy: () => oa6,
        SortOrder: () => ta6,
        StartAsyncInvokeCommand: () => ZzB,
        StartAsyncInvokeRequestFilterSensitiveLog: () => FHB,
        StopReason: () => Os6,
        SystemContentBlock: () => n_1,
        SystemContentBlockFilterSensitiveLog: () => GU0,
        ThrottlingException: () => nCB,
        Tool: () => s_1,
        ToolChoice: () => aE0,
        ToolInputSchema: () => a_1,
        ToolResultContentBlock: () => p_1,
        ToolResultStatus: () => Ls6,
        Trace: () => Ps6,
        ValidationException: () => aCB,
        VideoFormat: () => Ns6,
        VideoSource: () => l_1,
        __Client: () => s1.Client,
        paginateListAsyncInvokes: () => ko6
    });
    GzB.exports = ga6(cCB);
    var lCB = GXB(),
        jCB = r91(),
        ua6 = o91(),
        ma6 = t91(),
        yCB = yi(),
        da6 = H4(),
        iC = CB(),
        ca6 = YXB(),
        la6 = hG(),
        hM = P6(),
        kCB = h4(),
        _CB = EE0(),
        pa6 = h1((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "bedrock"
            })
        }, "resolveClientEndpointParameters"),
        BS = {
            UseFIPS: {
                type: "builtInParams",
                name: "useFipsEndpoint"
            },
            Endpoint: {
                type: "builtInParams",
                name: "endpoint"
            },
            Region: {
                type: "builtInParams",
                name: "region"
            },
            UseDualStack: {
                type: "builtInParams",
                name: "useDualstackEndpoint"
            }
        },
        ia6 = LCB(),
        xCB = KQ1(),
        vCB = SCB(),
        s1 = LD1(),
        na6 = h1((A) => {
            let {
                httpAuthSchemes: B,
                httpAuthSchemeProvider: Q,
                credentials: Z
            } = A;
            return {
                setHttpAuthScheme(D) {
                    let G = B.findIndex((F) => F.schemeId === D.schemeId);
                    if (G === -1) B.push(D);
                    else B.splice(G, 1, D)
                },
                httpAuthSchemes() {
                    return B
                },
                setHttpAuthSchemeProvider(D) {
                    Q = D
                },
                httpAuthSchemeProvider() {
                    return Q
                },
                setCredentials(D) {
                    Z = D
                },
                credentials() {
                    return Z
                }
            }
        }, "getHttpAuthExtensionConfiguration"),
        aa6 = h1((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        sa6 = h1((A, B) => {
            let Q = Object.assign(xCB.getAwsRegionExtensionConfiguration(A), s1.getDefaultExtensionConfiguration(A), vCB.getHttpHandlerExtensionConfiguration(A), na6(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, xCB.resolveAwsRegionExtensionConfiguration(Q), s1.resolveDefaultRuntimeConfig(Q), vCB.resolveHttpHandlerRuntimeConfig(Q), aa6(Q))
        }, "resolveRuntimeExtensions"),
        ZU0 = class extends s1.Client {
            static {
                h1(this, "BedrockRuntimeClient")
            }
            config;
            constructor(...[A]) {
                let B = ia6.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = pa6(B),
                    Z = yCB.resolveUserAgentConfig(Q),
                    D = kCB.resolveRetryConfig(Z),
                    G = da6.resolveRegionConfig(D),
                    F = jCB.resolveHostHeaderConfig(G),
                    I = hM.resolveEndpointConfig(F),
                    Y = ca6.resolveEventStreamSerdeConfig(I),
                    W = _CB.resolveHttpAuthSchemeConfig(Y),
                    J = lCB.resolveEventStreamConfig(W),
                    X = sa6(J, A?.extensions || []);
                this.config = X, this.middlewareStack.use(yCB.getUserAgentPlugin(this.config)), this.middlewareStack.use(kCB.getRetryPlugin(this.config)), this.middlewareStack.use(la6.getContentLengthPlugin(this.config)), this.middlewareStack.use(jCB.getHostHeaderPlugin(this.config)), this.middlewareStack.use(ua6.getLoggerPlugin(this.config)), this.middlewareStack.use(ma6.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(iC.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: _CB.defaultBedrockRuntimeHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: h1(async (V) => new iC.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": V.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(iC.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        QS = y3(),
        tV = class A extends s1.ServiceException {
            static {
                h1(this, "BedrockRuntimeServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        pCB = class A extends tV {
            static {
                h1(this, "AccessDeniedException")
            }
            name = "AccessDeniedException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "AccessDeniedException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        iE0;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.s3OutputDataConfig !== void 0) return Q.s3OutputDataConfig(B.s3OutputDataConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(iE0 || (iE0 = {}));
    var ra6 = {
            COMPLETED: "Completed",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress"
        },
        iCB = class A extends tV {
            static {
                h1(this, "InternalServerException")
            }
            name = "InternalServerException";
            $fault = "server";
            constructor(B) {
                super({
                    name: "InternalServerException",
                    $fault: "server",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        nCB = class A extends tV {
            static {
                h1(this, "ThrottlingException")
            }
            name = "ThrottlingException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ThrottlingException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        aCB = class A extends tV {
            static {
                h1(this, "ValidationException")
            }
            name = "ValidationException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ValidationException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        oa6 = {
            SUBMISSION_TIME: "SubmissionTime"
        },
        ta6 = {
            ASCENDING: "Ascending",
            DESCENDING: "Descending"
        },
        sCB = class A extends tV {
            static {
                h1(this, "ConflictException")
            }
            name = "ConflictException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ConflictException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        rCB = class A extends tV {
            static {
                h1(this, "ResourceNotFoundException")
            }
            name = "ResourceNotFoundException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ResourceNotFoundException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        oCB = class A extends tV {
            static {
                h1(this, "ServiceQuotaExceededException")
            }
            name = "ServiceQuotaExceededException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ServiceQuotaExceededException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        tCB = class A extends tV {
            static {
                h1(this, "ServiceUnavailableException")
            }
            name = "ServiceUnavailableException";
            $fault = "server";
            constructor(B) {
                super({
                    name: "ServiceUnavailableException",
                    $fault: "server",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        ea6 = {
            JPEG: "jpeg",
            PNG: "png"
        },
        f_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.bytes !== void 0) return Q.bytes(B.bytes);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(f_1 || (f_1 = {}));
    var As6 = {
            GROUNDING_SOURCE: "grounding_source",
            GUARD_CONTENT: "guard_content",
            QUERY: "query"
        },
        h_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.text !== void 0) return Q.text(B.text);
            if (B.image !== void 0) return Q.image(B.image);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(h_1 || (h_1 = {}));
    var Bs6 = {
            FULL: "FULL",
            INTERVENTIONS: "INTERVENTIONS"
        },
        Qs6 = {
            INPUT: "INPUT",
            OUTPUT: "OUTPUT"
        },
        Zs6 = {
            GUARDRAIL_INTERVENED: "GUARDRAIL_INTERVENED",
            NONE: "NONE"
        },
        Ds6 = {
            BLOCKED: "BLOCKED",
            NONE: "NONE"
        },
        Gs6 = {
            HIGH: "HIGH",
            LOW: "LOW",
            MEDIUM: "MEDIUM",
            NONE: "NONE"
        },
        Fs6 = {
            HIGH: "HIGH",
            LOW: "LOW",
            MEDIUM: "MEDIUM",
            NONE: "NONE"
        },
        Is6 = {
            HATE: "HATE",
            INSULTS: "INSULTS",
            MISCONDUCT: "MISCONDUCT",
            PROMPT_ATTACK: "PROMPT_ATTACK",
            SEXUAL: "SEXUAL",
            VIOLENCE: "VIOLENCE"
        },
        Ys6 = {
            BLOCKED: "BLOCKED",
            NONE: "NONE"
        },
        Ws6 = {
            GROUNDING: "GROUNDING",
            RELEVANCE: "RELEVANCE"
        },
        Js6 = {
            ANONYMIZED: "ANONYMIZED",
            BLOCKED: "BLOCKED",
            NONE: "NONE"
        },
        Xs6 = {
            ADDRESS: "ADDRESS",
            AGE: "AGE",
            AWS_ACCESS_KEY: "AWS_ACCESS_KEY",
            AWS_SECRET_KEY: "AWS_SECRET_KEY",
            CA_HEALTH_NUMBER: "CA_HEALTH_NUMBER",
            CA_SOCIAL_INSURANCE_NUMBER: "CA_SOCIAL_INSURANCE_NUMBER",
            CREDIT_DEBIT_CARD_CVV: "CREDIT_DEBIT_CARD_CVV",
            CREDIT_DEBIT_CARD_EXPIRY: "CREDIT_DEBIT_CARD_EXPIRY",
            CREDIT_DEBIT_CARD_NUMBER: "CREDIT_DEBIT_CARD_NUMBER",
            DRIVER_ID: "DRIVER_ID",
            EMAIL: "EMAIL",
            INTERNATIONAL_BANK_ACCOUNT_NUMBER: "INTERNATIONAL_BANK_ACCOUNT_NUMBER",
            IP_ADDRESS: "IP_ADDRESS",
            LICENSE_PLATE: "LICENSE_PLATE",
            MAC_ADDRESS: "MAC_ADDRESS",
            NAME: "NAME",
            PASSWORD: "PASSWORD",
            PHONE: "PHONE",
            PIN: "PIN",
            SWIFT_CODE: "SWIFT_CODE",
            UK_NATIONAL_HEALTH_SERVICE_NUMBER: "UK_NATIONAL_HEALTH_SERVICE_NUMBER",
            UK_NATIONAL_INSURANCE_NUMBER: "UK_NATIONAL_INSURANCE_NUMBER",
            UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER: "UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER",
            URL: "URL",
            USERNAME: "USERNAME",
            US_BANK_ACCOUNT_NUMBER: "US_BANK_ACCOUNT_NUMBER",
            US_BANK_ROUTING_NUMBER: "US_BANK_ROUTING_NUMBER",
            US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER: "US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER",
            US_PASSPORT_NUMBER: "US_PASSPORT_NUMBER",
            US_SOCIAL_SECURITY_NUMBER: "US_SOCIAL_SECURITY_NUMBER",
            VEHICLE_IDENTIFICATION_NUMBER: "VEHICLE_IDENTIFICATION_NUMBER"
        },
        Vs6 = {
            BLOCKED: "BLOCKED",
            NONE: "NONE"
        },
        Ks6 = {
            DENY: "DENY"
        },
        Cs6 = {
            BLOCKED: "BLOCKED",
            NONE: "NONE"
        },
        Hs6 = {
            PROFANITY: "PROFANITY"
        },
        zs6 = {
            DISABLED: "disabled",
            ENABLED: "enabled",
            ENABLED_FULL: "enabled_full"
        },
        Es6 = {
            DEFAULT: "default"
        },
        Us6 = {
            CSV: "csv",
            DOC: "doc",
            DOCX: "docx",
            HTML: "html",
            MD: "md",
            PDF: "pdf",
            TXT: "txt",
            XLS: "xls",
            XLSX: "xlsx"
        },
        g_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.bytes !== void 0) return Q.bytes(B.bytes);
            if (B.s3Location !== void 0) return Q.s3Location(B.s3Location);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(g_1 || (g_1 = {}));
    var ws6 = {
            JPEG: "jpeg",
            PNG: "png"
        },
        u_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.bytes !== void 0) return Q.bytes(B.bytes);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(u_1 || (u_1 = {}));
    var $s6 = {
            GROUNDING_SOURCE: "grounding_source",
            GUARD_CONTENT: "guard_content",
            QUERY: "query"
        },
        m_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.text !== void 0) return Q.text(B.text);
            if (B.image !== void 0) return Q.image(B.image);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(m_1 || (m_1 = {}));
    var qs6 = {
            GIF: "gif",
            JPEG: "jpeg",
            PNG: "png",
            WEBP: "webp"
        },
        d_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.bytes !== void 0) return Q.bytes(B.bytes);
            if (B.s3Location !== void 0) return Q.s3Location(B.s3Location);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(d_1 || (d_1 = {}));
    var c_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.reasoningText !== void 0) return Q.reasoningText(B.reasoningText);
            if (B.redactedContent !== void 0) return Q.redactedContent(B.redactedContent);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(c_1 || (c_1 = {}));
    var Ns6 = {
            FLV: "flv",
            MKV: "mkv",
            MOV: "mov",
            MP4: "mp4",
            MPEG: "mpeg",
            MPG: "mpg",
            THREE_GP: "three_gp",
            WEBM: "webm",
            WMV: "wmv"
        },
        l_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.bytes !== void 0) return Q.bytes(B.bytes);
            if (B.s3Location !== void 0) return Q.s3Location(B.s3Location);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(l_1 || (l_1 = {}));
    var p_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.json !== void 0) return Q.json(B.json);
            if (B.text !== void 0) return Q.text(B.text);
            if (B.image !== void 0) return Q.image(B.image);
            if (B.document !== void 0) return Q.document(B.document);
            if (B.video !== void 0) return Q.video(B.video);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(p_1 || (p_1 = {}));
    var Ls6 = {
            ERROR: "error",
            SUCCESS: "success"
        },
        i_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.text !== void 0) return Q.text(B.text);
            if (B.image !== void 0) return Q.image(B.image);
            if (B.document !== void 0) return Q.document(B.document);
            if (B.video !== void 0) return Q.video(B.video);
            if (B.toolUse !== void 0) return Q.toolUse(B.toolUse);
            if (B.toolResult !== void 0) return Q.toolResult(B.toolResult);
            if (B.guardContent !== void 0) return Q.guardContent(B.guardContent);
            if (B.cachePoint !== void 0) return Q.cachePoint(B.cachePoint);
            if (B.reasoningContent !== void 0) return Q.reasoningContent(B.reasoningContent);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(i_1 || (i_1 = {}));
    var Ms6 = {
            ASSISTANT: "assistant",
            USER: "user"
        },
        Rs6 = {
            OPTIMIZED: "optimized",
            STANDARD: "standard"
        },
        nE0;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.text !== void 0) return Q.text(B.text);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(nE0 || (nE0 = {}));
    var n_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.text !== void 0) return Q.text(B.text);
            if (B.guardContent !== void 0) return Q.guardContent(B.guardContent);
            if (B.cachePoint !== void 0) return Q.cachePoint(B.cachePoint);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(n_1 || (n_1 = {}));
    var aE0;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.auto !== void 0) return Q.auto(B.auto);
            if (B.any !== void 0) return Q.any(B.any);
            if (B.tool !== void 0) return Q.tool(B.tool);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(aE0 || (aE0 = {}));
    var a_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.json !== void 0) return Q.json(B.json);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(a_1 || (a_1 = {}));
    var s_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.toolSpec !== void 0) return Q.toolSpec(B.toolSpec);
            if (B.cachePoint !== void 0) return Q.cachePoint(B.cachePoint);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(s_1 || (s_1 = {}));
    var sE0;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.message !== void 0) return Q.message(B.message);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(sE0 || (sE0 = {}));
    var Os6 = {
            CONTENT_FILTERED: "content_filtered",
            END_TURN: "end_turn",
            GUARDRAIL_INTERVENED: "guardrail_intervened",
            MAX_TOKENS: "max_tokens",
            STOP_SEQUENCE: "stop_sequence",
            TOOL_USE: "tool_use"
        },
        eCB = class A extends tV {
            static {
                h1(this, "ModelErrorException")
            }
            name = "ModelErrorException";
            $fault = "client";
            originalStatusCode;
            resourceName;
            constructor(B) {
                super({
                    name: "ModelErrorException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.originalStatusCode = B.originalStatusCode, this.resourceName = B.resourceName
            }
        },
        AHB = class A extends tV {
            static {
                h1(this, "ModelNotReadyException")
            }
            name = "ModelNotReadyException";
            $fault = "client";
            $retryable = {};
            constructor(B) {
                super({
                    name: "ModelNotReadyException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        BHB = class A extends tV {
            static {
                h1(this, "ModelTimeoutException")
            }
            name = "ModelTimeoutException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ModelTimeoutException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        Ts6 = {
            ASYNC: "async",
            SYNC: "sync"
        },
        rE0;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.text !== void 0) return Q.text(B.text);
            if (B.redactedContent !== void 0) return Q.redactedContent(B.redactedContent);
            if (B.signature !== void 0) return Q.signature(B.signature);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(rE0 || (rE0 = {}));
    var oE0;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.text !== void 0) return Q.text(B.text);
            if (B.toolUse !== void 0) return Q.toolUse(B.toolUse);
            if (B.reasoningContent !== void 0) return Q.reasoningContent(B.reasoningContent);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(oE0 || (oE0 = {}));
    var tE0;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.toolUse !== void 0) return Q.toolUse(B.toolUse);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(tE0 || (tE0 = {}));
    var QHB = class A extends tV {
            static {
                h1(this, "ModelStreamErrorException")
            }
            name = "ModelStreamErrorException";
            $fault = "client";
            originalStatusCode;
            originalMessage;
            constructor(B) {
                super({
                    name: "ModelStreamErrorException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.originalStatusCode = B.originalStatusCode, this.originalMessage = B.originalMessage
            }
        },
        eE0;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.messageStart !== void 0) return Q.messageStart(B.messageStart);
            if (B.contentBlockStart !== void 0) return Q.contentBlockStart(B.contentBlockStart);
            if (B.contentBlockDelta !== void 0) return Q.contentBlockDelta(B.contentBlockDelta);
            if (B.contentBlockStop !== void 0) return Q.contentBlockStop(B.contentBlockStop);
            if (B.messageStop !== void 0) return Q.messageStop(B.messageStop);
            if (B.metadata !== void 0) return Q.metadata(B.metadata);
            if (B.internalServerException !== void 0) return Q.internalServerException(B.internalServerException);
            if (B.modelStreamErrorException !== void 0) return Q.modelStreamErrorException(B.modelStreamErrorException);
            if (B.validationException !== void 0) return Q.validationException(B.validationException);
            if (B.throttlingException !== void 0) return Q.throttlingException(B.throttlingException);
            if (B.serviceUnavailableException !== void 0) return Q.serviceUnavailableException(B.serviceUnavailableException);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(eE0 || (eE0 = {}));
    var Ps6 = {
            DISABLED: "DISABLED",
            ENABLED: "ENABLED",
            ENABLED_FULL: "ENABLED_FULL"
        },
        r_1;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.chunk !== void 0) return Q.chunk(B.chunk);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(r_1 || (r_1 = {}));
    var AU0;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.chunk !== void 0) return Q.chunk(B.chunk);
            if (B.internalServerException !== void 0) return Q.internalServerException(B.internalServerException);
            if (B.modelStreamErrorException !== void 0) return Q.modelStreamErrorException(B.modelStreamErrorException);
            if (B.validationException !== void 0) return Q.validationException(B.validationException);
            if (B.throttlingException !== void 0) return Q.throttlingException(B.throttlingException);
            if (B.modelTimeoutException !== void 0) return Q.modelTimeoutException(B.modelTimeoutException);
            if (B.serviceUnavailableException !== void 0) return Q.serviceUnavailableException(B.serviceUnavailableException);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(AU0 || (AU0 = {}));
    var BU0;
    ((A) => {
        A.visit = h1((B, Q) => {
            if (B.chunk !== void 0) return Q.chunk(B.chunk);
            if (B.internalServerException !== void 0) return Q.internalServerException(B.internalServerException);
            if (B.modelStreamErrorException !== void 0) return Q.modelStreamErrorException(B.modelStreamErrorException);
            if (B.validationException !== void 0) return Q.validationException(B.validationException);
            if (B.throttlingException !== void 0) return Q.throttlingException(B.throttlingException);
            if (B.modelTimeoutException !== void 0) return Q.modelTimeoutException(B.modelTimeoutException);
            if (B.serviceUnavailableException !== void 0) return Q.serviceUnavailableException(B.serviceUnavailableException);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(BU0 || (BU0 = {}));
    var ZHB = h1((A) => ({
            ...A,
            ...A.failureMessage && {
                failureMessage: s1.SENSITIVE_STRING
            },
            ...A.outputDataConfig && {
                outputDataConfig: A.outputDataConfig
            }
        }), "GetAsyncInvokeResponseFilterSensitiveLog"),
        DHB = h1((A) => ({
            ...A,
            ...A.failureMessage && {
                failureMessage: s1.SENSITIVE_STRING
            },
            ...A.outputDataConfig && {
                outputDataConfig: A.outputDataConfig
            }
        }), "AsyncInvokeSummaryFilterSensitiveLog"),
        GHB = h1((A) => ({
            ...A,
            ...A.asyncInvokeSummaries && {
                asyncInvokeSummaries: A.asyncInvokeSummaries.map((B) => DHB(B))
            }
        }), "ListAsyncInvokesResponseFilterSensitiveLog"),
        FHB = h1((A) => ({
            ...A,
            ...A.modelInput && {
                modelInput: s1.SENSITIVE_STRING
            },
            ...A.outputDataConfig && {
                outputDataConfig: A.outputDataConfig
            }
        }), "StartAsyncInvokeRequestFilterSensitiveLog"),
        Ss6 = h1((A) => {
            if (A.bytes !== void 0) return {
                bytes: A.bytes
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "GuardrailImageSourceFilterSensitiveLog"),
        js6 = h1((A) => ({
            ...A,
            ...A.source && {
                source: s1.SENSITIVE_STRING
            }
        }), "GuardrailImageBlockFilterSensitiveLog"),
        IHB = h1((A) => {
            if (A.text !== void 0) return {
                text: A.text
            };
            if (A.image !== void 0) return {
                image: s1.SENSITIVE_STRING
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "GuardrailContentBlockFilterSensitiveLog"),
        YHB = h1((A) => ({
            ...A,
            ...A.content && {
                content: A.content.map((B) => IHB(B))
            }
        }), "ApplyGuardrailRequestFilterSensitiveLog"),
        ys6 = h1((A) => {
            if (A.bytes !== void 0) return {
                bytes: A.bytes
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "GuardrailConverseImageSourceFilterSensitiveLog"),
        ks6 = h1((A) => ({
            ...A,
            ...A.source && {
                source: s1.SENSITIVE_STRING
            }
        }), "GuardrailConverseImageBlockFilterSensitiveLog"),
        DU0 = h1((A) => {
            if (A.text !== void 0) return {
                text: A.text
            };
            if (A.image !== void 0) return {
                image: s1.SENSITIVE_STRING
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "GuardrailConverseContentBlockFilterSensitiveLog"),
        _s6 = h1((A) => ({
            ...A
        }), "ReasoningTextBlockFilterSensitiveLog"),
        xs6 = h1((A) => {
            if (A.reasoningText !== void 0) return {
                reasoningText: s1.SENSITIVE_STRING
            };
            if (A.redactedContent !== void 0) return {
                redactedContent: A.redactedContent
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "ReasoningContentBlockFilterSensitiveLog"),
        WHB = h1((A) => {
            if (A.text !== void 0) return {
                text: A.text
            };
            if (A.image !== void 0) return {
                image: A.image
            };
            if (A.document !== void 0) return {
                document: A.document
            };
            if (A.video !== void 0) return {
                video: A.video
            };
            if (A.toolUse !== void 0) return {
                toolUse: A.toolUse
            };
            if (A.toolResult !== void 0) return {
                toolResult: A.toolResult
            };
            if (A.guardContent !== void 0) return {
                guardContent: DU0(A.guardContent)
            };
            if (A.cachePoint !== void 0) return {
                cachePoint: A.cachePoint
            };
            if (A.reasoningContent !== void 0) return {
                reasoningContent: s1.SENSITIVE_STRING
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "ContentBlockFilterSensitiveLog"),
        t_1 = h1((A) => ({
            ...A,
            ...A.content && {
                content: A.content.map((B) => WHB(B))
            }
        }), "MessageFilterSensitiveLog"),
        GU0 = h1((A) => {
            if (A.text !== void 0) return {
                text: A.text
            };
            if (A.guardContent !== void 0) return {
                guardContent: DU0(A.guardContent)
            };
            if (A.cachePoint !== void 0) return {
                cachePoint: A.cachePoint
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "SystemContentBlockFilterSensitiveLog"),
        JHB = h1((A) => ({
            ...A,
            ...A.messages && {
                messages: A.messages.map((B) => t_1(B))
            },
            ...A.system && {
                system: A.system.map((B) => GU0(B))
            },
            ...A.toolConfig && {
                toolConfig: A.toolConfig
            },
            ...A.promptVariables && {
                promptVariables: s1.SENSITIVE_STRING
            },
            ...A.requestMetadata && {
                requestMetadata: s1.SENSITIVE_STRING
            }
        }), "ConverseRequestFilterSensitiveLog"),
        XHB = h1((A) => {
            if (A.message !== void 0) return {
                message: t_1(A.message)
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "ConverseOutputFilterSensitiveLog"),
        VHB = h1((A) => ({
            ...A,
            ...A.output && {
                output: XHB(A.output)
            }
        }), "ConverseResponseFilterSensitiveLog"),
        KHB = h1((A) => ({
            ...A,
            ...A.messages && {
                messages: A.messages.map((B) => t_1(B))
            },
            ...A.system && {
                system: A.system.map((B) => GU0(B))
            },
            ...A.toolConfig && {
                toolConfig: A.toolConfig
            },
            ...A.promptVariables && {
                promptVariables: s1.SENSITIVE_STRING
            },
            ...A.requestMetadata && {
                requestMetadata: s1.SENSITIVE_STRING
            }
        }), "ConverseStreamRequestFilterSensitiveLog"),
        vs6 = h1((A) => {
            if (A.text !== void 0) return {
                text: A.text
            };
            if (A.redactedContent !== void 0) return {
                redactedContent: A.redactedContent
            };
            if (A.signature !== void 0) return {
                signature: A.signature
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "ReasoningContentBlockDeltaFilterSensitiveLog"),
        CHB = h1((A) => {
            if (A.text !== void 0) return {
                text: A.text
            };
            if (A.toolUse !== void 0) return {
                toolUse: A.toolUse
            };
            if (A.reasoningContent !== void 0) return {
                reasoningContent: s1.SENSITIVE_STRING
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "ContentBlockDeltaFilterSensitiveLog"),
        HHB = h1((A) => ({
            ...A,
            ...A.delta && {
                delta: CHB(A.delta)
            }
        }), "ContentBlockDeltaEventFilterSensitiveLog"),
        bs6 = h1((A) => {
            if (A.messageStart !== void 0) return {
                messageStart: A.messageStart
            };
            if (A.contentBlockStart !== void 0) return {
                contentBlockStart: A.contentBlockStart
            };
            if (A.contentBlockDelta !== void 0) return {
                contentBlockDelta: HHB(A.contentBlockDelta)
            };
            if (A.contentBlockStop !== void 0) return {
                contentBlockStop: A.contentBlockStop
            };
            if (A.messageStop !== void 0) return {
                messageStop: A.messageStop
            };
            if (A.metadata !== void 0) return {
                metadata: A.metadata
            };
            if (A.internalServerException !== void 0) return {
                internalServerException: A.internalServerException
            };
            if (A.modelStreamErrorException !== void 0) return {
                modelStreamErrorException: A.modelStreamErrorException
            };
            if (A.validationException !== void 0) return {
                validationException: A.validationException
            };
            if (A.throttlingException !== void 0) return {
                throttlingException: A.throttlingException
            };
            if (A.serviceUnavailableException !== void 0) return {
                serviceUnavailableException: A.serviceUnavailableException
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "ConverseStreamOutputFilterSensitiveLog"),
        zHB = h1((A) => ({
            ...A,
            ...A.stream && {
                stream: "STREAMING_CONTENT"
            }
        }), "ConverseStreamResponseFilterSensitiveLog"),
        EHB = h1((A) => ({
            ...A,
            ...A.body && {
                body: s1.SENSITIVE_STRING
            }
        }), "InvokeModelRequestFilterSensitiveLog"),
        UHB = h1((A) => ({
            ...A,
            ...A.body && {
                body: s1.SENSITIVE_STRING
            }
        }), "InvokeModelResponseFilterSensitiveLog"),
        fs6 = h1((A) => ({
            ...A,
            ...A.bytes && {
                bytes: s1.SENSITIVE_STRING
            }
        }), "BidirectionalInputPayloadPartFilterSensitiveLog"),
        hs6 = h1((A) => {
            if (A.chunk !== void 0) return {
                chunk: s1.SENSITIVE_STRING
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "InvokeModelWithBidirectionalStreamInputFilterSensitiveLog"),
        wHB = h1((A) => ({
            ...A,
            ...A.body && {
                body: "STREAMING_CONTENT"
            }
        }), "InvokeModelWithBidirectionalStreamRequestFilterSensitiveLog"),
        gs6 = h1((A) => ({
            ...A,
            ...A.bytes && {
                bytes: s1.SENSITIVE_STRING
            }
        }), "BidirectionalOutputPayloadPartFilterSensitiveLog"),
        us6 = h1((A) => {
            if (A.chunk !== void 0) return {
                chunk: s1.SENSITIVE_STRING
            };
            if (A.internalServerException !== void 0) return {
                internalServerException: A.internalServerException
            };
            if (A.modelStreamErrorException !== void 0) return {
                modelStreamErrorException: A.modelStreamErrorException
            };
            if (A.validationException !== void 0) return {
                validationException: A.validationException
            };
            if (A.throttlingException !== void 0) return {
                throttlingException: A.throttlingException
            };
            if (A.modelTimeoutException !== void 0) return {
                modelTimeoutException: A.modelTimeoutException
            };
            if (A.serviceUnavailableException !== void 0) return {
                serviceUnavailableException: A.serviceUnavailableException
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "InvokeModelWithBidirectionalStreamOutputFilterSensitiveLog"),
        $HB = h1((A) => ({
            ...A,
            ...A.body && {
                body: "STREAMING_CONTENT"
            }
        }), "InvokeModelWithBidirectionalStreamResponseFilterSensitiveLog"),
        qHB = h1((A) => ({
            ...A,
            ...A.body && {
                body: s1.SENSITIVE_STRING
            }
        }), "InvokeModelWithResponseStreamRequestFilterSensitiveLog"),
        ms6 = h1((A) => ({
            ...A,
            ...A.bytes && {
                bytes: s1.SENSITIVE_STRING
            }
        }), "PayloadPartFilterSensitiveLog"),
        ds6 = h1((A) => {
            if (A.chunk !== void 0) return {
                chunk: s1.SENSITIVE_STRING
            };
            if (A.internalServerException !== void 0) return {
                internalServerException: A.internalServerException
            };
            if (A.modelStreamErrorException !== void 0) return {
                modelStreamErrorException: A.modelStreamErrorException
            };
            if (A.validationException !== void 0) return {
                validationException: A.validationException
            };
            if (A.throttlingException !== void 0) return {
                throttlingException: A.throttlingException
            };
            if (A.modelTimeoutException !== void 0) return {
                modelTimeoutException: A.modelTimeoutException
            };
            if (A.serviceUnavailableException !== void 0) return {
                serviceUnavailableException: A.serviceUnavailableException
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "ResponseStreamFilterSensitiveLog"),
        NHB = h1((A) => ({
            ...A,
            ...A.body && {
                body: "STREAMING_CONTENT"
            }
        }), "InvokeModelWithResponseStreamResponseFilterSensitiveLog"),
        J8 = WI(),
        cs6 = T91(),
        ls6 = h1(async (A, B) => {
            let Q = iC.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/guardrail/{guardrailIdentifier}/version/{guardrailVersion}/apply"), Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", !1), Q.p("guardrailVersion", () => A.guardrailVersion, "{guardrailVersion}", !1);
            let D;
            return D = JSON.stringify(s1.take(A, {
                content: h1((G) => _r6(G, B), "content"),
                outputScope: [],
                source: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_ApplyGuardrailCommand"),
        ps6 = h1(async (A, B) => {
            let Q = iC.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/model/{modelId}/converse"), Q.p("modelId", () => A.modelId, "{modelId}", !1);
            let D;
            return D = JSON.stringify(s1.take(A, {
                additionalModelRequestFields: h1((G) => OD1(G, B), "additionalModelRequestFields"),
                additionalModelResponseFieldPaths: h1((G) => s1._json(G), "additionalModelResponseFieldPaths"),
                guardrailConfig: h1((G) => s1._json(G), "guardrailConfig"),
                inferenceConfig: h1((G) => _HB(G, B), "inferenceConfig"),
                messages: h1((G) => xHB(G, B), "messages"),
                performanceConfig: h1((G) => s1._json(G), "performanceConfig"),
                promptVariables: h1((G) => s1._json(G), "promptVariables"),
                requestMetadata: h1((G) => s1._json(G), "requestMetadata"),
                system: h1((G) => vHB(G, B), "system"),
                toolConfig: h1((G) => bHB(G, B), "toolConfig")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_ConverseCommand"),
        is6 = h1(async (A, B) => {
            let Q = iC.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/model/{modelId}/converse-stream"), Q.p("modelId", () => A.modelId, "{modelId}", !1);
            let D;
            return D = JSON.stringify(s1.take(A, {
                additionalModelRequestFields: h1((G) => OD1(G, B), "additionalModelRequestFields"),
                additionalModelResponseFieldPaths: h1((G) => s1._json(G), "additionalModelResponseFieldPaths"),
                guardrailConfig: h1((G) => s1._json(G), "guardrailConfig"),
                inferenceConfig: h1((G) => _HB(G, B), "inferenceConfig"),
                messages: h1((G) => xHB(G, B), "messages"),
                performanceConfig: h1((G) => s1._json(G), "performanceConfig"),
                promptVariables: h1((G) => s1._json(G), "promptVariables"),
                requestMetadata: h1((G) => s1._json(G), "requestMetadata"),
                system: h1((G) => vHB(G, B), "system"),
                toolConfig: h1((G) => bHB(G, B), "toolConfig")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_ConverseStreamCommand"),
        ns6 = h1(async (A, B) => {
            let Q = iC.requestBuilder(A, B),
                Z = {};
            Q.bp("/async-invoke/{invocationArn}"), Q.p("invocationArn", () => A.invocationArn, "{invocationArn}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetAsyncInvokeCommand"),
        as6 = h1(async (A, B) => {
            let Q = iC.requestBuilder(A, B),
                Z = s1.map({}, s1.isSerializableHeaderValue, {
                    [XU0]: A[Ax1] || "application/octet-stream",
                    [QU0]: A[QU0],
                    [sHB]: A[iHB],
                    [nHB]: A[lHB],
                    [aHB]: A[pHB],
                    [Qx1]: A[Bx1]
                });
            Q.bp("/model/{modelId}/invoke"), Q.p("modelId", () => A.modelId, "{modelId}", !1);
            let D;
            if (A.body !== void 0) D = A.body;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_InvokeModelCommand"),
        ss6 = h1(async (A, B) => {
            let Q = iC.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/model/{modelId}/invoke-with-bidirectional-stream"), Q.p("modelId", () => A.modelId, "{modelId}", !1);
            let D;
            if (A.body !== void 0) D = Hr6(A.body, B);
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_InvokeModelWithBidirectionalStreamCommand"),
        rs6 = h1(async (A, B) => {
            let Q = iC.requestBuilder(A, B),
                Z = s1.map({}, s1.isSerializableHeaderValue, {
                    [XU0]: A[Ax1] || "application/octet-stream",
                    [So6]: A[QU0],
                    [sHB]: A[iHB],
                    [nHB]: A[lHB],
                    [aHB]: A[pHB],
                    [Qx1]: A[Bx1]
                });
            Q.bp("/model/{modelId}/invoke-with-response-stream"), Q.p("modelId", () => A.modelId, "{modelId}", !1);
            let D;
            if (A.body !== void 0) D = A.body;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_InvokeModelWithResponseStreamCommand"),
        os6 = h1(async (A, B) => {
            let Q = iC.requestBuilder(A, B),
                Z = {};
            Q.bp("/async-invoke");
            let D = s1.map({
                    [mCB]: [() => A.submitTimeAfter !== void 0, () => s1.serializeDateTime(A[mCB]).toString()],
                    [dCB]: [() => A.submitTimeBefore !== void 0, () => s1.serializeDateTime(A[dCB]).toString()],
                    [gCB]: [, A[gCB]],
                    [bCB]: [() => A.maxResults !== void 0, () => A[bCB].toString()],
                    [fCB]: [, A[fCB]],
                    [hCB]: [, A[hCB]],
                    [uCB]: [, A[uCB]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAsyncInvokesCommand"),
        ts6 = h1(async (A, B) => {
            let Q = iC.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/async-invoke");
            let D;
            return D = JSON.stringify(s1.take(A, {
                clientRequestToken: [!0, (G) => G ?? cs6.v4()],
                modelId: [],
                modelInput: h1((G) => ur6(G, B), "modelInput"),
                outputDataConfig: h1((G) => s1._json(G), "outputDataConfig"),
                tags: h1((G) => s1._json(G), "tags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_StartAsyncInvokeCommand"),
        es6 = h1(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return ZS(A, B);
            let Q = s1.map({
                    $metadata: UG(A)
                }),
                Z = s1.expectNonNull(s1.expectObject(await J8.parseJsonBody(A.body, B)), "body"),
                D = s1.take(Z, {
                    action: s1.expectString,
                    actionReason: s1.expectString,
                    assessments: h1((G) => uHB(G, B), "assessments"),
                    guardrailCoverage: s1._json,
                    outputs: s1._json,
                    usage: s1._json
                });
            return Object.assign(Q, D), Q
        }, "de_ApplyGuardrailCommand"),
        Ar6 = h1(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return ZS(A, B);
            let Q = s1.map({
                    $metadata: UG(A)
                }),
                Z = s1.expectNonNull(s1.expectObject(await J8.parseJsonBody(A.body, B)), "body"),
                D = s1.take(Z, {
                    additionalModelResponseFields: h1((G) => e_1(G, B), "additionalModelResponseFields"),
                    metrics: s1._json,
                    output: h1((G) => Go6(J8.awsExpectUnion(G), B), "output"),
                    performanceConfig: s1._json,
                    stopReason: s1.expectString,
                    trace: h1((G) => Yo6(G, B), "trace"),
                    usage: s1._json
                });
            return Object.assign(Q, D), Q
        }, "de_ConverseCommand"),
        Br6 = h1(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return ZS(A, B);
            let Q = s1.map({
                    $metadata: UG(A)
                }),
                Z = A.body;
            return Q.stream = Er6(Z, B), Q
        }, "de_ConverseStreamCommand"),
        Qr6 = h1(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return ZS(A, B);
            let Q = s1.map({
                    $metadata: UG(A)
                }),
                Z = s1.expectNonNull(s1.expectObject(await J8.parseJsonBody(A.body, B)), "body"),
                D = s1.take(Z, {
                    clientRequestToken: s1.expectString,
                    endTime: h1((G) => s1.expectNonNull(s1.parseRfc3339DateTimeWithOffset(G)), "endTime"),
                    failureMessage: s1.expectString,
                    invocationArn: s1.expectString,
                    lastModifiedTime: h1((G) => s1.expectNonNull(s1.parseRfc3339DateTimeWithOffset(G)), "lastModifiedTime"),
                    modelArn: s1.expectString,
                    outputDataConfig: h1((G) => s1._json(J8.awsExpectUnion(G)), "outputDataConfig"),
                    status: s1.expectString,
                    submitTime: h1((G) => s1.expectNonNull(s1.parseRfc3339DateTimeWithOffset(G)), "submitTime")
                });
            return Object.assign(Q, D), Q
        }, "de_GetAsyncInvokeCommand"),
        Zr6 = h1(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return ZS(A, B);
            let Q = s1.map({
                    $metadata: UG(A),
                    [Ax1]: [, A.headers[XU0]],
                    [Bx1]: [, A.headers[Qx1]]
                }),
                Z = await s1.collectBody(A.body, B);
            return Q.body = Z, Q
        }, "de_InvokeModelCommand"),
        Dr6 = h1(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return ZS(A, B);
            let Q = s1.map({
                    $metadata: UG(A)
                }),
                Z = A.body;
            return Q.body = Ur6(Z, B), Q
        }, "de_InvokeModelWithBidirectionalStreamCommand"),
        Gr6 = h1(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return ZS(A, B);
            let Q = s1.map({
                    $metadata: UG(A),
                    [Ax1]: [, A.headers[jo6]],
                    [Bx1]: [, A.headers[Qx1]]
                }),
                Z = A.body;
            return Q.body = wr6(Z, B), Q
        }, "de_InvokeModelWithResponseStreamCommand"),
        Fr6 = h1(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return ZS(A, B);
            let Q = s1.map({
                    $metadata: UG(A)
                }),
                Z = s1.expectNonNull(s1.expectObject(await J8.parseJsonBody(A.body, B)), "body"),
                D = s1.take(Z, {
                    asyncInvokeSummaries: h1((G) => tr6(G, B), "asyncInvokeSummaries"),
                    nextToken: s1.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListAsyncInvokesCommand"),
        Ir6 = h1(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return ZS(A, B);
            let Q = s1.map({
                    $metadata: UG(A)
                }),
                Z = s1.expectNonNull(s1.expectObject(await J8.parseJsonBody(A.body, B)), "body"),
                D = s1.take(Z, {
                    invocationArn: s1.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_StartAsyncInvokeCommand"),
        ZS = h1(async (A, B) => {
            let Q = {
                    ...A,
                    body: await J8.parseJsonErrorBody(A.body, B)
                },
                Z = J8.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "AccessDeniedException":
                case "com.amazonaws.bedrockruntime#AccessDeniedException":
                    throw await Wr6(Q, B);
                case "InternalServerException":
                case "com.amazonaws.bedrockruntime#InternalServerException":
                    throw await LHB(Q, B);
                case "ResourceNotFoundException":
                case "com.amazonaws.bedrockruntime#ResourceNotFoundException":
                    throw await Kr6(Q, B);
                case "ServiceQuotaExceededException":
                case "com.amazonaws.bedrockruntime#ServiceQuotaExceededException":
                    throw await Cr6(Q, B);
                case "ThrottlingException":
                case "com.amazonaws.bedrockruntime#ThrottlingException":
                    throw await THB(Q, B);
                case "ValidationException":
                case "com.amazonaws.bedrockruntime#ValidationException":
                    throw await PHB(Q, B);
                case "ModelErrorException":
                case "com.amazonaws.bedrockruntime#ModelErrorException":
                    throw await Xr6(Q, B);
                case "ModelNotReadyException":
                case "com.amazonaws.bedrockruntime#ModelNotReadyException":
                    throw await Vr6(Q, B);
                case "ModelTimeoutException":
                case "com.amazonaws.bedrockruntime#ModelTimeoutException":
                    throw await RHB(Q, B);
                case "ServiceUnavailableException":
                case "com.amazonaws.bedrockruntime#ServiceUnavailableException":
                    throw await OHB(Q, B);
                case "ModelStreamErrorException":
                case "com.amazonaws.bedrockruntime#ModelStreamErrorException":
                    throw await MHB(Q, B);
                case "ConflictException":
                case "com.amazonaws.bedrockruntime#ConflictException":
                    throw await Jr6(Q, B);
                default:
                    let D = Q.body;
                    return Yr6({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        Yr6 = s1.withBaseException(tV),
        Wr6 = h1(async (A, B) => {
            let Q = s1.map({}),
                Z = A.body,
                D = s1.take(Z, {
                    message: s1.expectString
                });
            Object.assign(Q, D);
            let G = new pCB({
                $metadata: UG(A),
                ...Q
            });
            return s1.decorateServiceException(G, A.body)
        }, "de_AccessDeniedExceptionRes"),
        Jr6 = h1(async (A, B) => {
            let Q = s1.map({}),
                Z = A.body,
                D = s1.take(Z, {
                    message: s1.expectString
                });
            Object.assign(Q, D);
            let G = new sCB({
                $metadata: UG(A),
                ...Q
            });
            return s1.decorateServiceException(G, A.body)
        }, "de_ConflictExceptionRes"),
        LHB = h1(async (A, B) => {
            let Q = s1.map({}),
                Z = A.body,
                D = s1.take(Z, {
                    message: s1.expectString
                });
            Object.assign(Q, D);
            let G = new iCB({
                $metadata: UG(A),
                ...Q
            });
            return s1.decorateServiceException(G, A.body)
        }, "de_InternalServerExceptionRes"),
        Xr6 = h1(async (A, B) => {
            let Q = s1.map({}),
                Z = A.body,
                D = s1.take(Z, {
                    message: s1.expectString,
                    originalStatusCode: s1.expectInt32,
                    resourceName: s1.expectString
                });
            Object.assign(Q, D);
            let G = new eCB({
                $metadata: UG(A),
                ...Q
            });
            return s1.decorateServiceException(G, A.body)
        }, "de_ModelErrorExceptionRes"),
        Vr6 = h1(async (A, B) => {
            let Q = s1.map({}),
                Z = A.body,
                D = s1.take(Z, {
                    message: s1.expectString
                });
            Object.assign(Q, D);
            let G = new AHB({
                $metadata: UG(A),
                ...Q
            });
            return s1.decorateServiceException(G, A.body)
        }, "de_ModelNotReadyExceptionRes"),
        MHB = h1(async (A, B) => {
            let Q = s1.map({}),
                Z = A.body,
                D = s1.take(Z, {
                    message: s1.expectString,
                    originalMessage: s1.expectString,
                    originalStatusCode: s1.expectInt32
                });
            Object.assign(Q, D);
            let G = new QHB({
                $metadata: UG(A),
                ...Q
            });
            return s1.decorateServiceException(G, A.body)
        }, "de_ModelStreamErrorExceptionRes"),
        RHB = h1(async (A, B) => {
            let Q = s1.map({}),
                Z = A.body,
                D = s1.take(Z, {
                    message: s1.expectString
                });
            Object.assign(Q, D);
            let G = new BHB({
                $metadata: UG(A),
                ...Q
            });
            return s1.decorateServiceException(G, A.body)
        }, "de_ModelTimeoutExceptionRes"),
        Kr6 = h1(async (A, B) => {
            let Q = s1.map({}),
                Z = A.body,
                D = s1.take(Z, {
                    message: s1.expectString
                });
            Object.assign(Q, D);
            let G = new rCB({
                $metadata: UG(A),
                ...Q
            });
            return s1.decorateServiceException(G, A.body)
        }, "de_ResourceNotFoundExceptionRes"),
        Cr6 = h1(async (A, B) => {
            let Q = s1.map({}),
                Z = A.body,
                D = s1.take(Z, {
                    message: s1.expectString
                });
            Object.assign(Q, D);
            let G = new oCB({
                $metadata: UG(A),
                ...Q
            });
            return s1.decorateServiceException(G, A.body)
        }, "de_ServiceQuotaExceededExceptionRes"),
        OHB = h1(async (A, B) => {
            let Q = s1.map({}),
                Z = A.body,
                D = s1.take(Z, {
                    message: s1.expectString
                });
            Object.assign(Q, D);
            let G = new tCB({
                $metadata: UG(A),
                ...Q
            });
            return s1.decorateServiceException(G, A.body)
        }, "de_ServiceUnavailableExceptionRes"),
        THB = h1(async (A, B) => {
            let Q = s1.map({}),
                Z = A.body,
                D = s1.take(Z, {
                    message: s1.expectString
                });
            Object.assign(Q, D);
            let G = new nCB({
                $metadata: UG(A),
                ...Q
            });
            return s1.decorateServiceException(G, A.body)
        }, "de_ThrottlingExceptionRes"),
        PHB = h1(async (A, B) => {
            let Q = s1.map({}),
                Z = A.body,
                D = s1.take(Z, {
                    message: s1.expectString
                });
            Object.assign(Q, D);
            let G = new aCB({
                $metadata: UG(A),
                ...Q
            });
            return s1.decorateServiceException(G, A.body)
        }, "de_ValidationExceptionRes"),
        Hr6 = h1((A, B) => {
            let Q = h1((Z) => r_1.visit(Z, {
                chunk: h1((D) => zr6(D, B), "chunk"),
                _: h1((D) => D, "_")
            }), "eventMarshallingVisitor");
            return B.eventStreamMarshaller.serialize(A, Q)
        }, "se_InvokeModelWithBidirectionalStreamInput"),
        zr6 = h1((A, B) => {
            let Q = {
                    ":event-type": {
                        type: "string",
                        value: "chunk"
                    },
                    ":message-type": {
                        type: "string",
                        value: "event"
                    },
                    ":content-type": {
                        type: "string",
                        value: "application/json"
                    }
                },
                Z = new Uint8Array;
            return Z = Pr6(A, B), Z = B.utf8Decoder(JSON.stringify(Z)), {
                headers: Q,
                body: Z
            }
        }, "se_BidirectionalInputPayloadPart_event"),
        Er6 = h1((A, B) => {
            return B.eventStreamMarshaller.deserialize(A, async (Q) => {
                if (Q.messageStart != null) return {
                    messageStart: await Rr6(Q.messageStart, B)
                };
                if (Q.contentBlockStart != null) return {
                    contentBlockStart: await Nr6(Q.contentBlockStart, B)
                };
                if (Q.contentBlockDelta != null) return {
                    contentBlockDelta: await qr6(Q.contentBlockDelta, B)
                };
                if (Q.contentBlockStop != null) return {
                    contentBlockStop: await Lr6(Q.contentBlockStop, B)
                };
                if (Q.messageStop != null) return {
                    messageStop: await Or6(Q.messageStop, B)
                };
                if (Q.metadata != null) return {
                    metadata: await Mr6(Q.metadata, B)
                };
                if (Q.internalServerException != null) return {
                    internalServerException: await FU0(Q.internalServerException, B)
                };
                if (Q.modelStreamErrorException != null) return {
                    modelStreamErrorException: await IU0(Q.modelStreamErrorException, B)
                };
                if (Q.validationException != null) return {
                    validationException: await JU0(Q.validationException, B)
                };
                if (Q.throttlingException != null) return {
                    throttlingException: await WU0(Q.throttlingException, B)
                };
                if (Q.serviceUnavailableException != null) return {
                    serviceUnavailableException: await YU0(Q.serviceUnavailableException, B)
                };
                return {
                    $unknown: A
                }
            })
        }, "de_ConverseStreamOutput"),
        Ur6 = h1((A, B) => {
            return B.eventStreamMarshaller.deserialize(A, async (Q) => {
                if (Q.chunk != null) return {
                    chunk: await $r6(Q.chunk, B)
                };
                if (Q.internalServerException != null) return {
                    internalServerException: await FU0(Q.internalServerException, B)
                };
                if (Q.modelStreamErrorException != null) return {
                    modelStreamErrorException: await IU0(Q.modelStreamErrorException, B)
                };
                if (Q.validationException != null) return {
                    validationException: await JU0(Q.validationException, B)
                };
                if (Q.throttlingException != null) return {
                    throttlingException: await WU0(Q.throttlingException, B)
                };
                if (Q.modelTimeoutException != null) return {
                    modelTimeoutException: await SHB(Q.modelTimeoutException, B)
                };
                if (Q.serviceUnavailableException != null) return {
                    serviceUnavailableException: await YU0(Q.serviceUnavailableException, B)
                };
                return {
                    $unknown: A
                }
            })
        }, "de_InvokeModelWithBidirectionalStreamOutput"),
        wr6 = h1((A, B) => {
            return B.eventStreamMarshaller.deserialize(A, async (Q) => {
                if (Q.chunk != null) return {
                    chunk: await Tr6(Q.chunk, B)
                };
                if (Q.internalServerException != null) return {
                    internalServerException: await FU0(Q.internalServerException, B)
                };
                if (Q.modelStreamErrorException != null) return {
                    modelStreamErrorException: await IU0(Q.modelStreamErrorException, B)
                };
                if (Q.validationException != null) return {
                    validationException: await JU0(Q.validationException, B)
                };
                if (Q.throttlingException != null) return {
                    throttlingException: await WU0(Q.throttlingException, B)
                };
                if (Q.modelTimeoutException != null) return {
                    modelTimeoutException: await SHB(Q.modelTimeoutException, B)
                };
                if (Q.serviceUnavailableException != null) return {
                    serviceUnavailableException: await YU0(Q.serviceUnavailableException, B)
                };
                return {
                    $unknown: A
                }
            })
        }, "de_ResponseStream"),
        $r6 = h1(async (A, B) => {
            let Q = {},
                Z = await J8.parseJsonBody(A.body, B);
            return Object.assign(Q, Ao6(Z, B)), Q
        }, "de_BidirectionalOutputPayloadPart_event"),
        qr6 = h1(async (A, B) => {
            let Q = {},
                Z = await J8.parseJsonBody(A.body, B);
            return Object.assign(Q, Zo6(Z, B)), Q
        }, "de_ContentBlockDeltaEvent_event"),
        Nr6 = h1(async (A, B) => {
            let Q = {},
                Z = await J8.parseJsonBody(A.body, B);
            return Object.assign(Q, s1._json(Z)), Q
        }, "de_ContentBlockStartEvent_event"),
        Lr6 = h1(async (A, B) => {
            let Q = {},
                Z = await J8.parseJsonBody(A.body, B);
            return Object.assign(Q, s1._json(Z)), Q
        }, "de_ContentBlockStopEvent_event"),
        Mr6 = h1(async (A, B) => {
            let Q = {},
                Z = await J8.parseJsonBody(A.body, B);
            return Object.assign(Q, Fo6(Z, B)), Q
        }, "de_ConverseStreamMetadataEvent_event"),
        FU0 = h1(async (A, B) => {
            let Q = {
                ...A,
                body: await J8.parseJsonBody(A.body, B)
            };
            return LHB(Q, B)
        }, "de_InternalServerException_event"),
        Rr6 = h1(async (A, B) => {
            let Q = {},
                Z = await J8.parseJsonBody(A.body, B);
            return Object.assign(Q, s1._json(Z)), Q
        }, "de_MessageStartEvent_event"),
        Or6 = h1(async (A, B) => {
            let Q = {},
                Z = await J8.parseJsonBody(A.body, B);
            return Object.assign(Q, $o6(Z, B)), Q
        }, "de_MessageStopEvent_event"),
        IU0 = h1(async (A, B) => {
            let Q = {
                ...A,
                body: await J8.parseJsonBody(A.body, B)
            };
            return MHB(Q, B)
        }, "de_ModelStreamErrorException_event"),
        SHB = h1(async (A, B) => {
            let Q = {
                ...A,
                body: await J8.parseJsonBody(A.body, B)
            };
            return RHB(Q, B)
        }, "de_ModelTimeoutException_event"),
        Tr6 = h1(async (A, B) => {
            let Q = {},
                Z = await J8.parseJsonBody(A.body, B);
            return Object.assign(Q, qo6(Z, B)), Q
        }, "de_PayloadPart_event"),
        YU0 = h1(async (A, B) => {
            let Q = {
                ...A,
                body: await J8.parseJsonBody(A.body, B)
            };
            return OHB(Q, B)
        }, "de_ServiceUnavailableException_event"),
        WU0 = h1(async (A, B) => {
            let Q = {
                ...A,
                body: await J8.parseJsonBody(A.body, B)
            };
            return THB(Q, B)
        }, "de_ThrottlingException_event"),
        JU0 = h1(async (A, B) => {
            let Q = {
                ...A,
                body: await J8.parseJsonBody(A.body, B)
            };
            return PHB(Q, B)
        }, "de_ValidationException_event"),
        Pr6 = h1((A, B) => {
            return s1.take(A, {
                bytes: B.base64Encoder
            })
        }, "se_BidirectionalInputPayloadPart"),
        Sr6 = h1((A, B) => {
            return i_1.visit(A, {
                cachePoint: h1((Q) => ({
                    cachePoint: s1._json(Q)
                }), "cachePoint"),
                document: h1((Q) => ({
                    document: jHB(Q, B)
                }), "document"),
                guardContent: h1((Q) => ({
                    guardContent: yHB(Q, B)
                }), "guardContent"),
                image: h1((Q) => ({
                    image: kHB(Q, B)
                }), "image"),
                reasoningContent: h1((Q) => ({
                    reasoningContent: mr6(Q, B)
                }), "reasoningContent"),
                text: h1((Q) => ({
                    text: Q
                }), "text"),
                toolResult: h1((Q) => ({
                    toolResult: pr6(Q, B)
                }), "toolResult"),
                toolUse: h1((Q) => ({
                    toolUse: rr6(Q, B)
                }), "toolUse"),
                video: h1((Q) => ({
                    video: fHB(Q, B)
                }), "video"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_ContentBlock"),
        jr6 = h1((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return Sr6(Q, B)
            })
        }, "se_ContentBlocks"),
        jHB = h1((A, B) => {
            return s1.take(A, {
                format: [],
                name: [],
                source: h1((Q) => yr6(Q, B), "source")
            })
        }, "se_DocumentBlock"),
        yr6 = h1((A, B) => {
            return g_1.visit(A, {
                bytes: h1((Q) => ({
                    bytes: B.base64Encoder(Q)
                }), "bytes"),
                s3Location: h1((Q) => ({
                    s3Location: s1._json(Q)
                }), "s3Location"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_DocumentSource"),
        kr6 = h1((A, B) => {
            return h_1.visit(A, {
                image: h1((Q) => ({
                    image: br6(Q, B)
                }), "image"),
                text: h1((Q) => ({
                    text: s1._json(Q)
                }), "text"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_GuardrailContentBlock"),
        _r6 = h1((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return kr6(Q, B)
            })
        }, "se_GuardrailContentBlockList"),
        yHB = h1((A, B) => {
            return m_1.visit(A, {
                image: h1((Q) => ({
                    image: xr6(Q, B)
                }), "image"),
                text: h1((Q) => ({
                    text: s1._json(Q)
                }), "text"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_GuardrailConverseContentBlock"),
        xr6 = h1((A, B) => {
            return s1.take(A, {
                format: [],
                source: h1((Q) => vr6(Q, B), "source")
            })
        }, "se_GuardrailConverseImageBlock"),
        vr6 = h1((A, B) => {
            return u_1.visit(A, {
                bytes: h1((Q) => ({
                    bytes: B.base64Encoder(Q)
                }), "bytes"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_GuardrailConverseImageSource"),
        br6 = h1((A, B) => {
            return s1.take(A, {
                format: [],
                source: h1((Q) => fr6(Q, B), "source")
            })
        }, "se_GuardrailImageBlock"),
        fr6 = h1((A, B) => {
            return f_1.visit(A, {
                bytes: h1((Q) => ({
                    bytes: B.base64Encoder(Q)
                }), "bytes"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_GuardrailImageSource"),
        kHB = h1((A, B) => {
            return s1.take(A, {
                format: [],
                source: h1((Q) => hr6(Q, B), "source")
            })
        }, "se_ImageBlock"),
        hr6 = h1((A, B) => {
            return d_1.visit(A, {
                bytes: h1((Q) => ({
                    bytes: B.base64Encoder(Q)
                }), "bytes"),
                s3Location: h1((Q) => ({
                    s3Location: s1._json(Q)
                }), "s3Location"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_ImageSource"),
        _HB = h1((A, B) => {
            return s1.take(A, {
                maxTokens: [],
                stopSequences: s1._json,
                temperature: s1.serializeFloat,
                topP: s1.serializeFloat
            })
        }, "se_InferenceConfiguration"),
        gr6 = h1((A, B) => {
            return s1.take(A, {
                content: h1((Q) => jr6(Q, B), "content"),
                role: []
            })
        }, "se_Message"),
        xHB = h1((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return gr6(Q, B)
            })
        }, "se_Messages"),
        ur6 = h1((A, B) => {
            return A
        }, "se_ModelInputPayload"),
        mr6 = h1((A, B) => {
            return c_1.visit(A, {
                reasoningText: h1((Q) => ({
                    reasoningText: s1._json(Q)
                }), "reasoningText"),
                redactedContent: h1((Q) => ({
                    redactedContent: B.base64Encoder(Q)
                }), "redactedContent"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_ReasoningContentBlock"),
        dr6 = h1((A, B) => {
            return n_1.visit(A, {
                cachePoint: h1((Q) => ({
                    cachePoint: s1._json(Q)
                }), "cachePoint"),
                guardContent: h1((Q) => ({
                    guardContent: yHB(Q, B)
                }), "guardContent"),
                text: h1((Q) => ({
                    text: Q
                }), "text"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_SystemContentBlock"),
        vHB = h1((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return dr6(Q, B)
            })
        }, "se_SystemContentBlocks"),
        cr6 = h1((A, B) => {
            return s_1.visit(A, {
                cachePoint: h1((Q) => ({
                    cachePoint: s1._json(Q)
                }), "cachePoint"),
                toolSpec: h1((Q) => ({
                    toolSpec: sr6(Q, B)
                }), "toolSpec"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_Tool"),
        bHB = h1((A, B) => {
            return s1.take(A, {
                toolChoice: s1._json,
                tools: h1((Q) => ar6(Q, B), "tools")
            })
        }, "se_ToolConfiguration"),
        lr6 = h1((A, B) => {
            return a_1.visit(A, {
                json: h1((Q) => ({
                    json: OD1(Q, B)
                }), "json"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_ToolInputSchema"),
        pr6 = h1((A, B) => {
            return s1.take(A, {
                content: h1((Q) => nr6(Q, B), "content"),
                status: [],
                toolUseId: []
            })
        }, "se_ToolResultBlock"),
        ir6 = h1((A, B) => {
            return p_1.visit(A, {
                document: h1((Q) => ({
                    document: jHB(Q, B)
                }), "document"),
                image: h1((Q) => ({
                    image: kHB(Q, B)
                }), "image"),
                json: h1((Q) => ({
                    json: OD1(Q, B)
                }), "json"),
                text: h1((Q) => ({
                    text: Q
                }), "text"),
                video: h1((Q) => ({
                    video: fHB(Q, B)
                }), "video"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_ToolResultContentBlock"),
        nr6 = h1((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return ir6(Q, B)
            })
        }, "se_ToolResultContentBlocks"),
        ar6 = h1((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return cr6(Q, B)
            })
        }, "se_Tools"),
        sr6 = h1((A, B) => {
            return s1.take(A, {
                description: [],
                inputSchema: h1((Q) => lr6(Q, B), "inputSchema"),
                name: []
            })
        }, "se_ToolSpecification"),
        rr6 = h1((A, B) => {
            return s1.take(A, {
                input: h1((Q) => OD1(Q, B), "input"),
                name: [],
                toolUseId: []
            })
        }, "se_ToolUseBlock"),
        fHB = h1((A, B) => {
            return s1.take(A, {
                format: [],
                source: h1((Q) => or6(Q, B), "source")
            })
        }, "se_VideoBlock"),
        or6 = h1((A, B) => {
            return l_1.visit(A, {
                bytes: h1((Q) => ({
                    bytes: B.base64Encoder(Q)
                }), "bytes"),
                s3Location: h1((Q) => ({
                    s3Location: s1._json(Q)
                }), "s3Location"),
                _: h1((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_VideoSource"),
        OD1 = h1((A, B) => {
            return A
        }, "se_Document"),
        tr6 = h1((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return er6(Z, B)
            })
        }, "de_AsyncInvokeSummaries"),
        er6 = h1((A, B) => {
            return s1.take(A, {
                clientRequestToken: s1.expectString,
                endTime: h1((Q) => s1.expectNonNull(s1.parseRfc3339DateTimeWithOffset(Q)), "endTime"),
                failureMessage: s1.expectString,
                invocationArn: s1.expectString,
                lastModifiedTime: h1((Q) => s1.expectNonNull(s1.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                modelArn: s1.expectString,
                outputDataConfig: h1((Q) => s1._json(J8.awsExpectUnion(Q)), "outputDataConfig"),
                status: s1.expectString,
                submitTime: h1((Q) => s1.expectNonNull(s1.parseRfc3339DateTimeWithOffset(Q)), "submitTime")
            })
        }, "de_AsyncInvokeSummary"),
        Ao6 = h1((A, B) => {
            return s1.take(A, {
                bytes: B.base64Decoder
            })
        }, "de_BidirectionalOutputPayloadPart"),
        Bo6 = h1((A, B) => {
            if (A.cachePoint != null) return {
                cachePoint: s1._json(A.cachePoint)
            };
            if (A.document != null) return {
                document: hHB(A.document, B)
            };
            if (A.guardContent != null) return {
                guardContent: Ho6(J8.awsExpectUnion(A.guardContent), B)
            };
            if (A.image != null) return {
                image: dHB(A.image, B)
            };
            if (A.reasoningContent != null) return {
                reasoningContent: No6(J8.awsExpectUnion(A.reasoningContent), B)
            };
            if (s1.expectString(A.text) !== void 0) return {
                text: s1.expectString(A.text)
            };
            if (A.toolResult != null) return {
                toolResult: Mo6(A.toolResult, B)
            };
            if (A.toolUse != null) return {
                toolUse: To6(A.toolUse, B)
            };
            if (A.video != null) return {
                video: cHB(A.video, B)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_ContentBlock"),
        Qo6 = h1((A, B) => {
            if (A.reasoningContent != null) return {
                reasoningContent: Lo6(J8.awsExpectUnion(A.reasoningContent), B)
            };
            if (s1.expectString(A.text) !== void 0) return {
                text: s1.expectString(A.text)
            };
            if (A.toolUse != null) return {
                toolUse: s1._json(A.toolUse)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_ContentBlockDelta"),
        Zo6 = h1((A, B) => {
            return s1.take(A, {
                contentBlockIndex: s1.expectInt32,
                delta: h1((Q) => Qo6(J8.awsExpectUnion(Q), B), "delta")
            })
        }, "de_ContentBlockDeltaEvent"),
        Do6 = h1((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return Bo6(J8.awsExpectUnion(Z), B)
            })
        }, "de_ContentBlocks"),
        Go6 = h1((A, B) => {
            if (A.message != null) return {
                message: wo6(A.message, B)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_ConverseOutput"),
        Fo6 = h1((A, B) => {
            return s1.take(A, {
                metrics: s1._json,
                performanceConfig: s1._json,
                trace: h1((Q) => Io6(Q, B), "trace"),
                usage: s1._json
            })
        }, "de_ConverseStreamMetadataEvent"),
        Io6 = h1((A, B) => {
            return s1.take(A, {
                guardrail: h1((Q) => mHB(Q, B), "guardrail"),
                promptRouter: s1._json
            })
        }, "de_ConverseStreamTrace"),
        Yo6 = h1((A, B) => {
            return s1.take(A, {
                guardrail: h1((Q) => mHB(Q, B), "guardrail"),
                promptRouter: s1._json
            })
        }, "de_ConverseTrace"),
        hHB = h1((A, B) => {
            return s1.take(A, {
                format: s1.expectString,
                name: s1.expectString,
                source: h1((Q) => Wo6(J8.awsExpectUnion(Q), B), "source")
            })
        }, "de_DocumentBlock"),
        Wo6 = h1((A, B) => {
            if (A.bytes != null) return {
                bytes: B.base64Decoder(A.bytes)
            };
            if (A.s3Location != null) return {
                s3Location: s1._json(A.s3Location)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_DocumentSource"),
        gHB = h1((A, B) => {
            return s1.take(A, {
                contentPolicy: s1._json,
                contextualGroundingPolicy: h1((Q) => Co6(Q, B), "contextualGroundingPolicy"),
                invocationMetrics: s1._json,
                sensitiveInformationPolicy: s1._json,
                topicPolicy: s1._json,
                wordPolicy: s1._json
            })
        }, "de_GuardrailAssessment"),
        uHB = h1((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return gHB(Z, B)
            })
        }, "de_GuardrailAssessmentList"),
        Jo6 = h1((A, B) => {
            return Object.entries(A).reduce((Q, [Z, D]) => {
                if (D === null) return Q;
                return Q[Z] = uHB(D, B), Q
            }, {})
        }, "de_GuardrailAssessmentListMap"),
        Xo6 = h1((A, B) => {
            return Object.entries(A).reduce((Q, [Z, D]) => {
                if (D === null) return Q;
                return Q[Z] = gHB(D, B), Q
            }, {})
        }, "de_GuardrailAssessmentMap"),
        Vo6 = h1((A, B) => {
            return s1.take(A, {
                action: s1.expectString,
                detected: s1.expectBoolean,
                score: s1.limitedParseDouble,
                threshold: s1.limitedParseDouble,
                type: s1.expectString
            })
        }, "de_GuardrailContextualGroundingFilter"),
        Ko6 = h1((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return Vo6(Z, B)
            })
        }, "de_GuardrailContextualGroundingFilters"),
        Co6 = h1((A, B) => {
            return s1.take(A, {
                filters: h1((Q) => Ko6(Q, B), "filters")
            })
        }, "de_GuardrailContextualGroundingPolicyAssessment"),
        Ho6 = h1((A, B) => {
            if (A.image != null) return {
                image: zo6(A.image, B)
            };
            if (A.text != null) return {
                text: s1._json(A.text)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_GuardrailConverseContentBlock"),
        zo6 = h1((A, B) => {
            return s1.take(A, {
                format: s1.expectString,
                source: h1((Q) => Eo6(J8.awsExpectUnion(Q), B), "source")
            })
        }, "de_GuardrailConverseImageBlock"),
        Eo6 = h1((A, B) => {
            if (A.bytes != null) return {
                bytes: B.base64Decoder(A.bytes)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_GuardrailConverseImageSource"),
        mHB = h1((A, B) => {
            return s1.take(A, {
                actionReason: s1.expectString,
                inputAssessment: h1((Q) => Xo6(Q, B), "inputAssessment"),
                modelOutput: s1._json,
                outputAssessments: h1((Q) => Jo6(Q, B), "outputAssessments")
            })
        }, "de_GuardrailTraceAssessment"),
        dHB = h1((A, B) => {
            return s1.take(A, {
                format: s1.expectString,
                source: h1((Q) => Uo6(J8.awsExpectUnion(Q), B), "source")
            })
        }, "de_ImageBlock"),
        Uo6 = h1((A, B) => {
            if (A.bytes != null) return {
                bytes: B.base64Decoder(A.bytes)
            };
            if (A.s3Location != null) return {
                s3Location: s1._json(A.s3Location)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_ImageSource"),
        wo6 = h1((A, B) => {
            return s1.take(A, {
                content: h1((Q) => Do6(Q, B), "content"),
                role: s1.expectString
            })
        }, "de_Message"),
        $o6 = h1((A, B) => {
            return s1.take(A, {
                additionalModelResponseFields: h1((Q) => e_1(Q, B), "additionalModelResponseFields"),
                stopReason: s1.expectString
            })
        }, "de_MessageStopEvent"),
        qo6 = h1((A, B) => {
            return s1.take(A, {
                bytes: B.base64Decoder
            })
        }, "de_PayloadPart"),
        No6 = h1((A, B) => {
            if (A.reasoningText != null) return {
                reasoningText: s1._json(A.reasoningText)
            };
            if (A.redactedContent != null) return {
                redactedContent: B.base64Decoder(A.redactedContent)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_ReasoningContentBlock"),
        Lo6 = h1((A, B) => {
            if (A.redactedContent != null) return {
                redactedContent: B.base64Decoder(A.redactedContent)
            };
            if (s1.expectString(A.signature) !== void 0) return {
                signature: s1.expectString(A.signature)
            };
            if (s1.expectString(A.text) !== void 0) return {
                text: s1.expectString(A.text)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_ReasoningContentBlockDelta"),
        Mo6 = h1((A, B) => {
            return s1.take(A, {
                content: h1((Q) => Oo6(Q, B), "content"),
                status: s1.expectString,
                toolUseId: s1.expectString
            })
        }, "de_ToolResultBlock"),
        Ro6 = h1((A, B) => {
            if (A.document != null) return {
                document: hHB(A.document, B)
            };
            if (A.image != null) return {
                image: dHB(A.image, B)
            };
            if (A.json != null) return {
                json: e_1(A.json, B)
            };
            if (s1.expectString(A.text) !== void 0) return {
                text: s1.expectString(A.text)
            };
            if (A.video != null) return {
                video: cHB(A.video, B)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_ToolResultContentBlock"),
        Oo6 = h1((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return Ro6(J8.awsExpectUnion(Z), B)
            })
        }, "de_ToolResultContentBlocks"),
        To6 = h1((A, B) => {
            return s1.take(A, {
                input: h1((Q) => e_1(Q, B), "input"),
                name: s1.expectString,
                toolUseId: s1.expectString
            })
        }, "de_ToolUseBlock"),
        cHB = h1((A, B) => {
            return s1.take(A, {
                format: s1.expectString,
                source: h1((Q) => Po6(J8.awsExpectUnion(Q), B), "source")
            })
        }, "de_VideoBlock"),
        Po6 = h1((A, B) => {
            if (A.bytes != null) return {
                bytes: B.base64Decoder(A.bytes)
            };
            if (A.s3Location != null) return {
                s3Location: s1._json(A.s3Location)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_VideoSource"),
        e_1 = h1((A, B) => {
            return A
        }, "de_Document"),
        UG = h1((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        QU0 = "accept",
        Ax1 = "contentType",
        XU0 = "content-type",
        lHB = "guardrailIdentifier",
        pHB = "guardrailVersion",
        bCB = "maxResults",
        fCB = "nextToken",
        Bx1 = "performanceConfigLatency",
        hCB = "sortBy",
        gCB = "statusEquals",
        uCB = "sortOrder",
        mCB = "submitTimeAfter",
        dCB = "submitTimeBefore",
        iHB = "trace",
        So6 = "x-amzn-bedrock-accept",
        jo6 = "x-amzn-bedrock-content-type",
        nHB = "x-amzn-bedrock-guardrailidentifier",
        aHB = "x-amzn-bedrock-guardrailversion",
        Qx1 = "x-amzn-bedrock-performanceconfig-latency",
        sHB = "x-amzn-bedrock-trace",
        rHB = class extends s1.Command.classBuilder().ep(BS).m(function(A, B, Q, Z) {
            return [QS.getSerdePlugin(Q, this.serialize, this.deserialize), hM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockFrontendService", "ApplyGuardrail", {}).n("BedrockRuntimeClient", "ApplyGuardrailCommand").f(YHB, void 0).ser(ls6).de(es6).build() {
            static {
                h1(this, "ApplyGuardrailCommand")
            }
        },
        oHB = class extends s1.Command.classBuilder().ep(BS).m(function(A, B, Q, Z) {
            return [QS.getSerdePlugin(Q, this.serialize, this.deserialize), hM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockFrontendService", "Converse", {}).n("BedrockRuntimeClient", "ConverseCommand").f(JHB, VHB).ser(ps6).de(Ar6).build() {
            static {
                h1(this, "ConverseCommand")
            }
        },
        tHB = class extends s1.Command.classBuilder().ep(BS).m(function(A, B, Q, Z) {
            return [QS.getSerdePlugin(Q, this.serialize, this.deserialize), hM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockFrontendService", "ConverseStream", {
            eventStream: {
                output: !0
            }
        }).n("BedrockRuntimeClient", "ConverseStreamCommand").f(KHB, zHB).ser(is6).de(Br6).build() {
            static {
                h1(this, "ConverseStreamCommand")
            }
        },
        eHB = class extends s1.Command.classBuilder().ep(BS).m(function(A, B, Q, Z) {
            return [QS.getSerdePlugin(Q, this.serialize, this.deserialize), hM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockFrontendService", "GetAsyncInvoke", {}).n("BedrockRuntimeClient", "GetAsyncInvokeCommand").f(void 0, ZHB).ser(ns6).de(Qr6).build() {
            static {
                h1(this, "GetAsyncInvokeCommand")
            }
        },
        AzB = class extends s1.Command.classBuilder().ep(BS).m(function(A, B, Q, Z) {
            return [QS.getSerdePlugin(Q, this.serialize, this.deserialize), hM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockFrontendService", "InvokeModel", {}).n("BedrockRuntimeClient", "InvokeModelCommand").f(EHB, UHB).ser(as6).de(Zr6).build() {
            static {
                h1(this, "InvokeModelCommand")
            }
        },
        BzB = class extends s1.Command.classBuilder().ep(BS).m(function(A, B, Q, Z) {
            return [QS.getSerdePlugin(Q, this.serialize, this.deserialize), hM.getEndpointPlugin(Q, A.getEndpointParameterInstructions()), lCB.getEventStreamPlugin(Q)]
        }).s("AmazonBedrockFrontendService", "InvokeModelWithBidirectionalStream", {
            eventStream: {
                input: !0,
                output: !0
            }
        }).n("BedrockRuntimeClient", "InvokeModelWithBidirectionalStreamCommand").f(wHB, $HB).ser(ss6).de(Dr6).build() {
            static {
                h1(this, "InvokeModelWithBidirectionalStreamCommand")
            }
        },
        QzB = class extends s1.Command.classBuilder().ep(BS).m(function(A, B, Q, Z) {
            return [QS.getSerdePlugin(Q, this.serialize, this.deserialize), hM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockFrontendService", "InvokeModelWithResponseStream", {
            eventStream: {
                output: !0
            }
        }).n("BedrockRuntimeClient", "InvokeModelWithResponseStreamCommand").f(qHB, NHB).ser(rs6).de(Gr6).build() {
            static {
                h1(this, "InvokeModelWithResponseStreamCommand")
            }
        },
        VU0 = class extends s1.Command.classBuilder().ep(BS).m(function(A, B, Q, Z) {
            return [QS.getSerdePlugin(Q, this.serialize, this.deserialize), hM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockFrontendService", "ListAsyncInvokes", {}).n("BedrockRuntimeClient", "ListAsyncInvokesCommand").f(void 0, GHB).ser(os6).de(Fr6).build() {
            static {
                h1(this, "ListAsyncInvokesCommand")
            }
        },
        ZzB = class extends s1.Command.classBuilder().ep(BS).m(function(A, B, Q, Z) {
            return [QS.getSerdePlugin(Q, this.serialize, this.deserialize), hM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockFrontendService", "StartAsyncInvoke", {}).n("BedrockRuntimeClient", "StartAsyncInvokeCommand").f(FHB, void 0).ser(ts6).de(Ir6).build() {
            static {
                h1(this, "StartAsyncInvokeCommand")
            }
        },
        yo6 = {
            ApplyGuardrailCommand: rHB,
            ConverseCommand: oHB,
            ConverseStreamCommand: tHB,
            GetAsyncInvokeCommand: eHB,
            InvokeModelCommand: AzB,
            InvokeModelWithBidirectionalStreamCommand: BzB,
            InvokeModelWithResponseStreamCommand: QzB,
            ListAsyncInvokesCommand: VU0,
            StartAsyncInvokeCommand: ZzB
        },
        DzB = class extends ZU0 {
            static {
                h1(this, "BedrockRuntime")
            }
        };
    s1.createAggregatedClient(yo6, DzB);
    var ko6 = iC.createPaginator(ZU0, VU0, "nextToken", "nextToken", "maxResults")
});