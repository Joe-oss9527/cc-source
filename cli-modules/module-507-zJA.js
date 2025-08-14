var zJA = E((vA5, HJA) => {
    var {
        defineProperty: dH1,
        getOwnPropertyDescriptor: q8Q,
        getOwnPropertyNames: N8Q
    } = Object, L8Q = Object.prototype.hasOwnProperty, p = (A, B) => dH1(A, "name", {
        value: B,
        configurable: !0
    }), M8Q = (A, B) => {
        for (var Q in B) dH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, R8Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of N8Q(B))
                if (!L8Q.call(A, D) && D !== Q) dH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = q8Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, O8Q = (A) => R8Q(dH1({}, "__esModule", {
        value: !0
    }), A), PIA = {};
    M8Q(PIA, {
        AccessDeniedException: () => SIA,
        AgreementStatus: () => b8Q,
        ApplicationType: () => c8Q,
        AttributeType: () => a8Q,
        AuthorizationStatus: () => y5Q,
        AutomatedEvaluationConfigFilterSensitiveLog: () => aIA,
        AutomatedEvaluationCustomMetricConfigFilterSensitiveLog: () => iIA,
        AutomatedEvaluationCustomMetricSource: () => vH1,
        AutomatedEvaluationCustomMetricSourceFilterSensitiveLog: () => pIA,
        BatchDeleteEvaluationJobCommand: () => CWA,
        BatchDeleteEvaluationJobErrorFilterSensitiveLog: () => dIA,
        BatchDeleteEvaluationJobItemFilterSensitiveLog: () => cIA,
        BatchDeleteEvaluationJobRequestFilterSensitiveLog: () => mIA,
        BatchDeleteEvaluationJobResponseFilterSensitiveLog: () => lIA,
        Bedrock: () => CJA,
        BedrockClient: () => UV,
        BedrockServiceException: () => Ew,
        ByteContentDocFilterSensitiveLog: () => BYA,
        CommitmentDuration: () => P5Q,
        ConflictException: () => xIA,
        CreateCustomModelCommand: () => HWA,
        CreateEvaluationJobCommand: () => zWA,
        CreateEvaluationJobRequestFilterSensitiveLog: () => BWA,
        CreateFoundationModelAgreementCommand: () => EWA,
        CreateGuardrailCommand: () => UWA,
        CreateGuardrailRequestFilterSensitiveLog: () => wYA,
        CreateGuardrailVersionCommand: () => wWA,
        CreateGuardrailVersionRequestFilterSensitiveLog: () => $YA,
        CreateInferenceProfileCommand: () => $WA,
        CreateInferenceProfileRequestFilterSensitiveLog: () => bYA,
        CreateMarketplaceModelEndpointCommand: () => qWA,
        CreateModelCopyJobCommand: () => NWA,
        CreateModelCustomizationJobCommand: () => LWA,
        CreateModelCustomizationJobRequestFilterSensitiveLog: () => nYA,
        CreateModelImportJobCommand: () => MWA,
        CreateModelInvocationJobCommand: () => RWA,
        CreatePromptRouterCommand: () => OWA,
        CreatePromptRouterRequestFilterSensitiveLog: () => cYA,
        CreateProvisionedModelThroughputCommand: () => TWA,
        CustomMetricDefinitionFilterSensitiveLog: () => k5Q,
        CustomizationConfig: () => Fo1,
        CustomizationType: () => h8Q,
        DeleteCustomModelCommand: () => PWA,
        DeleteFoundationModelAgreementCommand: () => SWA,
        DeleteGuardrailCommand: () => jWA,
        DeleteImportedModelCommand: () => yWA,
        DeleteInferenceProfileCommand: () => kWA,
        DeleteMarketplaceModelEndpointCommand: () => _WA,
        DeleteModelInvocationLoggingConfigurationCommand: () => xWA,
        DeletePromptRouterCommand: () => vWA,
        DeleteProvisionedModelThroughputCommand: () => bWA,
        DeregisterMarketplaceModelEndpointCommand: () => fWA,
        EndpointConfig: () => Do1,
        EntitlementAvailability: () => x5Q,
        EvaluationBedrockModelFilterSensitiveLog: () => tIA,
        EvaluationConfig: () => bH1,
        EvaluationConfigFilterSensitiveLog: () => $o1,
        EvaluationDatasetFilterSensitiveLog: () => nIA,
        EvaluationDatasetLocation: () => Wo1,
        EvaluationDatasetMetricConfigFilterSensitiveLog: () => wo1,
        EvaluationInferenceConfig: () => uH1,
        EvaluationInferenceConfigFilterSensitiveLog: () => To1,
        EvaluationJobStatus: () => d8Q,
        EvaluationJobType: () => e8Q,
        EvaluationModelConfig: () => Xo1,
        EvaluationModelConfigFilterSensitiveLog: () => eIA,
        EvaluationPrecomputedRagSourceConfig: () => Ko1,
        EvaluationTaskType: () => l8Q,
        EvaluatorModelConfig: () => Jo1,
        ExternalSourceFilterSensitiveLog: () => QYA,
        ExternalSourceType: () => i8Q,
        ExternalSourcesGenerationConfigurationFilterSensitiveLog: () => AYA,
        ExternalSourcesRetrieveAndGenerateConfigurationFilterSensitiveLog: () => ZYA,
        FineTuningJobStatus: () => g5Q,
        FoundationModelLifecycleStatus: () => R5Q,
        GenerationConfigurationFilterSensitiveLog: () => DYA,
        GetCustomModelCommand: () => hWA,
        GetCustomModelResponseFilterSensitiveLog: () => uIA,
        GetEvaluationJobCommand: () => gWA,
        GetEvaluationJobRequestFilterSensitiveLog: () => JYA,
        GetEvaluationJobResponseFilterSensitiveLog: () => QWA,
        GetFoundationModelAvailabilityCommand: () => uWA,
        GetFoundationModelCommand: () => mWA,
        GetGuardrailCommand: () => dWA,
        GetGuardrailResponseFilterSensitiveLog: () => kYA,
        GetImportedModelCommand: () => cWA,
        GetInferenceProfileCommand: () => lWA,
        GetInferenceProfileResponseFilterSensitiveLog: () => fYA,
        GetMarketplaceModelEndpointCommand: () => pWA,
        GetModelCopyJobCommand: () => iWA,
        GetModelCustomizationJobCommand: () => nWA,
        GetModelCustomizationJobResponseFilterSensitiveLog: () => aYA,
        GetModelImportJobCommand: () => aWA,
        GetModelInvocationJobCommand: () => sWA,
        GetModelInvocationJobResponseFilterSensitiveLog: () => uYA,
        GetModelInvocationLoggingConfigurationCommand: () => rWA,
        GetPromptRouterCommand: () => oWA,
        GetPromptRouterResponseFilterSensitiveLog: () => lYA,
        GetProvisionedModelThroughputCommand: () => tWA,
        GetUseCaseForModelAccessCommand: () => eWA,
        GuardrailContentFilterAction: () => B5Q,
        GuardrailContentFilterConfigFilterSensitiveLog: () => VYA,
        GuardrailContentFilterFilterSensitiveLog: () => qYA,
        GuardrailContentFilterType: () => D5Q,
        GuardrailContentFiltersTierConfigFilterSensitiveLog: () => KYA,
        GuardrailContentFiltersTierFilterSensitiveLog: () => NYA,
        GuardrailContentFiltersTierName: () => G5Q,
        GuardrailContentPolicyConfigFilterSensitiveLog: () => No1,
        GuardrailContentPolicyFilterSensitiveLog: () => LYA,
        GuardrailContextualGroundingAction: () => F5Q,
        GuardrailContextualGroundingFilterConfigFilterSensitiveLog: () => CYA,
        GuardrailContextualGroundingFilterFilterSensitiveLog: () => MYA,
        GuardrailContextualGroundingFilterType: () => I5Q,
        GuardrailContextualGroundingPolicyConfigFilterSensitiveLog: () => Lo1,
        GuardrailContextualGroundingPolicyFilterSensitiveLog: () => RYA,
        GuardrailFilterStrength: () => Z5Q,
        GuardrailManagedWordsConfigFilterSensitiveLog: () => EYA,
        GuardrailManagedWordsFilterSensitiveLog: () => SYA,
        GuardrailManagedWordsType: () => C5Q,
        GuardrailModality: () => Q5Q,
        GuardrailPiiEntityType: () => W5Q,
        GuardrailSensitiveInformationAction: () => Y5Q,
        GuardrailStatus: () => H5Q,
        GuardrailSummaryFilterSensitiveLog: () => _YA,
        GuardrailTopicAction: () => X5Q,
        GuardrailTopicConfigFilterSensitiveLog: () => zYA,
        GuardrailTopicFilterSensitiveLog: () => TYA,
        GuardrailTopicPolicyConfigFilterSensitiveLog: () => Mo1,
        GuardrailTopicPolicyFilterSensitiveLog: () => PYA,
        GuardrailTopicType: () => V5Q,
        GuardrailTopicsTierConfigFilterSensitiveLog: () => HYA,
        GuardrailTopicsTierFilterSensitiveLog: () => OYA,
        GuardrailTopicsTierName: () => J5Q,
        GuardrailWordAction: () => K5Q,
        GuardrailWordConfigFilterSensitiveLog: () => UYA,
        GuardrailWordFilterSensitiveLog: () => jYA,
        GuardrailWordPolicyConfigFilterSensitiveLog: () => Ro1,
        GuardrailWordPolicyFilterSensitiveLog: () => yYA,
        HumanEvaluationConfigFilterSensitiveLog: () => oIA,
        HumanEvaluationCustomMetricFilterSensitiveLog: () => sIA,
        HumanWorkflowConfigFilterSensitiveLog: () => rIA,
        ImplicitFilterConfigurationFilterSensitiveLog: () => GYA,
        InferenceProfileModelSource: () => Co1,
        InferenceProfileStatus: () => z5Q,
        InferenceProfileSummaryFilterSensitiveLog: () => hYA,
        InferenceProfileType: () => E5Q,
        InferenceType: () => L5Q,
        InternalServerException: () => jIA,
        InvocationLogSource: () => Io1,
        InvocationLogsConfigFilterSensitiveLog: () => gIA,
        JobStatusDetails: () => h5Q,
        KnowledgeBaseConfig: () => hH1,
        KnowledgeBaseConfigFilterSensitiveLog: () => eYA,
        KnowledgeBaseRetrievalConfigurationFilterSensitiveLog: () => Oo1,
        KnowledgeBaseRetrieveAndGenerateConfigurationFilterSensitiveLog: () => rYA,
        KnowledgeBaseVectorSearchConfigurationFilterSensitiveLog: () => sYA,
        ListCustomModelsCommand: () => jo1,
        ListEvaluationJobsCommand: () => yo1,
        ListFoundationModelAgreementOffersCommand: () => AJA,
        ListFoundationModelsCommand: () => BJA,
        ListGuardrailsCommand: () => ko1,
        ListGuardrailsResponseFilterSensitiveLog: () => xYA,
        ListImportedModelsCommand: () => _o1,
        ListInferenceProfilesCommand: () => xo1,
        ListInferenceProfilesResponseFilterSensitiveLog: () => gYA,
        ListMarketplaceModelEndpointsCommand: () => vo1,
        ListModelCopyJobsCommand: () => bo1,
        ListModelCustomizationJobsCommand: () => fo1,
        ListModelImportJobsCommand: () => ho1,
        ListModelInvocationJobsCommand: () => go1,
        ListModelInvocationJobsResponseFilterSensitiveLog: () => dYA,
        ListPromptRoutersCommand: () => uo1,
        ListPromptRoutersResponseFilterSensitiveLog: () => iYA,
        ListProvisionedModelThroughputsCommand: () => mo1,
        ListTagsForResourceCommand: () => QJA,
        MetadataAttributeSchemaFilterSensitiveLog: () => _5Q,
        MetadataConfigurationForRerankingFilterSensitiveLog: () => IYA,
        ModelCopyJobStatus: () => U5Q,
        ModelCustomization: () => N5Q,
        ModelCustomizationJobStatus: () => f5Q,
        ModelDataSource: () => Go1,
        ModelImportJobStatus: () => w5Q,
        ModelInvocationJobInputDataConfig: () => Ho1,
        ModelInvocationJobOutputDataConfig: () => zo1,
        ModelInvocationJobStatus: () => q5Q,
        ModelInvocationJobSummaryFilterSensitiveLog: () => mYA,
        ModelModality: () => M5Q,
        ModelStatus: () => g8Q,
        OfferType: () => b5Q,
        PerformanceConfigLatency: () => p8Q,
        PromptRouterStatus: () => O5Q,
        PromptRouterSummaryFilterSensitiveLog: () => pYA,
        PromptRouterType: () => T5Q,
        PromptTemplateFilterSensitiveLog: () => qo1,
        ProvisionedModelStatus: () => S5Q,
        PutModelInvocationLoggingConfigurationCommand: () => ZJA,
        PutUseCaseForModelAccessCommand: () => DJA,
        QueryTransformationType: () => n8Q,
        RAGConfig: () => gH1,
        RAGConfigFilterSensitiveLog: () => AWA,
        RatingScaleItemValue: () => xH1,
        RegionAvailability: () => v5Q,
        RegisterMarketplaceModelEndpointCommand: () => GJA,
        RequestMetadataBaseFiltersFilterSensitiveLog: () => Eo1,
        RequestMetadataFilters: () => Yo1,
        RequestMetadataFiltersFilterSensitiveLog: () => hIA,
        RerankingMetadataSelectionMode: () => r8Q,
        RerankingMetadataSelectiveModeConfiguration: () => Vo1,
        RerankingMetadataSelectiveModeConfigurationFilterSensitiveLog: () => FYA,
        ResourceNotFoundException: () => yIA,
        RetrievalFilter: () => fH1,
        RetrievalFilterFilterSensitiveLog: () => u5Q,
        RetrieveAndGenerateConfigurationFilterSensitiveLog: () => tYA,
        RetrieveAndGenerateType: () => t8Q,
        RetrieveConfigFilterSensitiveLog: () => oYA,
        S3InputFormat: () => $5Q,
        SearchType: () => s8Q,
        ServiceQuotaExceededException: () => vIA,
        ServiceUnavailableException: () => bIA,
        SortByProvisionedModels: () => j5Q,
        SortJobsBy: () => A5Q,
        SortModelsBy: () => u8Q,
        SortOrder: () => m8Q,
        Status: () => f8Q,
        StopEvaluationJobCommand: () => FJA,
        StopEvaluationJobRequestFilterSensitiveLog: () => XYA,
        StopModelCustomizationJobCommand: () => IJA,
        StopModelInvocationJobCommand: () => YJA,
        TagResourceCommand: () => WJA,
        ThrottlingException: () => kIA,
        TooManyTagsException: () => fIA,
        TrainingDataConfigFilterSensitiveLog: () => cH1,
        UntagResourceCommand: () => JJA,
        UpdateGuardrailCommand: () => XJA,
        UpdateGuardrailRequestFilterSensitiveLog: () => vYA,
        UpdateMarketplaceModelEndpointCommand: () => VJA,
        UpdateProvisionedModelThroughputCommand: () => KJA,
        ValidationException: () => _IA,
        VectorSearchBedrockRerankingConfigurationFilterSensitiveLog: () => YYA,
        VectorSearchRerankingConfigurationFilterSensitiveLog: () => WYA,
        VectorSearchRerankingConfigurationType: () => o8Q,
        __Client: () => x.Client,
        paginateListCustomModels: () => XGQ,
        paginateListEvaluationJobs: () => VGQ,
        paginateListGuardrails: () => KGQ,
        paginateListImportedModels: () => CGQ,
        paginateListInferenceProfiles: () => HGQ,
        paginateListMarketplaceModelEndpoints: () => zGQ,
        paginateListModelCopyJobs: () => EGQ,
        paginateListModelCustomizationJobs: () => UGQ,
        paginateListModelImportJobs: () => wGQ,
        paginateListModelInvocationJobs: () => $GQ,
        paginateListPromptRouters: () => qGQ,
        paginateListProvisionedModelThroughputs: () => NGQ
    });
    HJA.exports = O8Q(PIA);
    var DIA = A91(),
        T8Q = B91(),
        P8Q = Q91(),
        GIA = sp(),
        S8Q = H4(),
        N2 = CB(),
        j8Q = hG(),
        wB = P6(),
        FIA = h4(),
        IIA = Rs1(),
        y8Q = p((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "bedrock"
            })
        }, "resolveClientEndpointParameters"),
        PB = {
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
        k8Q = ZIA(),
        YIA = k91(),
        WIA = VV(),
        x = C6(),
        _8Q = p((A) => {
            let {
                httpAuthSchemes: B,
                httpAuthSchemeProvider: Q,
                credentials: Z,
                token: D
            } = A;
            return {
                setHttpAuthScheme(G) {
                    let F = B.findIndex((I) => I.schemeId === G.schemeId);
                    if (F === -1) B.push(G);
                    else B.splice(F, 1, G)
                },
                httpAuthSchemes() {
                    return B
                },
                setHttpAuthSchemeProvider(G) {
                    Q = G
                },
                httpAuthSchemeProvider() {
                    return Q
                },
                setCredentials(G) {
                    Z = G
                },
                credentials() {
                    return Z
                },
                setToken(G) {
                    D = G
                },
                token() {
                    return D
                }
            }
        }, "getHttpAuthExtensionConfiguration"),
        x8Q = p((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials(),
                token: A.token()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        v8Q = p((A, B) => {
            let Q = Object.assign(YIA.getAwsRegionExtensionConfiguration(A), x.getDefaultExtensionConfiguration(A), WIA.getHttpHandlerExtensionConfiguration(A), _8Q(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, YIA.resolveAwsRegionExtensionConfiguration(Q), x.resolveDefaultRuntimeConfig(Q), WIA.resolveHttpHandlerRuntimeConfig(Q), x8Q(Q))
        }, "resolveRuntimeExtensions"),
        UV = class extends x.Client {
            static {
                p(this, "BedrockClient")
            }
            config;
            constructor(...[A]) {
                let B = k8Q.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = y8Q(B),
                    Z = GIA.resolveUserAgentConfig(Q),
                    D = FIA.resolveRetryConfig(Z),
                    G = S8Q.resolveRegionConfig(D),
                    F = DIA.resolveHostHeaderConfig(G),
                    I = wB.resolveEndpointConfig(F),
                    Y = IIA.resolveHttpAuthSchemeConfig(I),
                    W = v8Q(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(GIA.getUserAgentPlugin(this.config)), this.middlewareStack.use(FIA.getRetryPlugin(this.config)), this.middlewareStack.use(j8Q.getContentLengthPlugin(this.config)), this.middlewareStack.use(DIA.getHostHeaderPlugin(this.config)), this.middlewareStack.use(T8Q.getLoggerPlugin(this.config)), this.middlewareStack.use(P8Q.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(N2.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: IIA.defaultBedrockHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: p(async (J) => new N2.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials,
                        "smithy.api#httpBearerAuth": J.token
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(N2.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        SB = y3(),
        Ew = class A extends x.ServiceException {
            static {
                p(this, "BedrockServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        SIA = class A extends Ew {
            static {
                p(this, "AccessDeniedException")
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
        b8Q = {
            AVAILABLE: "AVAILABLE",
            ERROR: "ERROR",
            NOT_AVAILABLE: "NOT_AVAILABLE",
            PENDING: "PENDING"
        },
        jIA = class A extends Ew {
            static {
                p(this, "InternalServerException")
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
        yIA = class A extends Ew {
            static {
                p(this, "ResourceNotFoundException")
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
        kIA = class A extends Ew {
            static {
                p(this, "ThrottlingException")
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
        _IA = class A extends Ew {
            static {
                p(this, "ValidationException")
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
        xIA = class A extends Ew {
            static {
                p(this, "ConflictException")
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
        Do1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.sageMaker !== void 0) return Q.sageMaker(B.sageMaker);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Do1 || (Do1 = {}));
    var f8Q = {
            INCOMPATIBLE_ENDPOINT: "INCOMPATIBLE_ENDPOINT",
            REGISTERED: "REGISTERED"
        },
        vIA = class A extends Ew {
            static {
                p(this, "ServiceQuotaExceededException")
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
        bIA = class A extends Ew {
            static {
                p(this, "ServiceUnavailableException")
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
        Go1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.s3DataSource !== void 0) return Q.s3DataSource(B.s3DataSource);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Go1 || (Go1 = {}));
    var fIA = class A extends Ew {
            static {
                p(this, "TooManyTagsException")
            }
            name = "TooManyTagsException";
            $fault = "client";
            resourceName;
            constructor(B) {
                super({
                    name: "TooManyTagsException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.resourceName = B.resourceName
            }
        },
        Fo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.distillationConfig !== void 0) return Q.distillationConfig(B.distillationConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Fo1 || (Fo1 = {}));
    var h8Q = {
            CONTINUED_PRE_TRAINING: "CONTINUED_PRE_TRAINING",
            DISTILLATION: "DISTILLATION",
            FINE_TUNING: "FINE_TUNING",
            IMPORTED: "IMPORTED"
        },
        g8Q = {
            ACTIVE: "Active",
            CREATING: "Creating",
            FAILED: "Failed"
        },
        Io1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.s3Uri !== void 0) return Q.s3Uri(B.s3Uri);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Io1 || (Io1 = {}));
    var Yo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.equals !== void 0) return Q.equals(B.equals);
            if (B.notEquals !== void 0) return Q.notEquals(B.notEquals);
            if (B.andAll !== void 0) return Q.andAll(B.andAll);
            if (B.orAll !== void 0) return Q.orAll(B.orAll);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Yo1 || (Yo1 = {}));
    var u8Q = {
            CREATION_TIME: "CreationTime"
        },
        m8Q = {
            ASCENDING: "Ascending",
            DESCENDING: "Descending"
        },
        d8Q = {
            COMPLETED: "Completed",
            DELETING: "Deleting",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress",
            STOPPED: "Stopped",
            STOPPING: "Stopping"
        },
        c8Q = {
            MODEL_EVALUATION: "ModelEvaluation",
            RAG_EVALUATION: "RagEvaluation"
        },
        xH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.stringValue !== void 0) return Q.stringValue(B.stringValue);
            if (B.floatValue !== void 0) return Q.floatValue(B.floatValue);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(xH1 || (xH1 = {}));
    var vH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.customMetricDefinition !== void 0) return Q.customMetricDefinition(B.customMetricDefinition);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(vH1 || (vH1 = {}));
    var Wo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.s3Uri !== void 0) return Q.s3Uri(B.s3Uri);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Wo1 || (Wo1 = {}));
    var l8Q = {
            CLASSIFICATION: "Classification",
            CUSTOM: "Custom",
            GENERATION: "Generation",
            QUESTION_AND_ANSWER: "QuestionAndAnswer",
            SUMMARIZATION: "Summarization"
        },
        Jo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.bedrockEvaluatorModels !== void 0) return Q.bedrockEvaluatorModels(B.bedrockEvaluatorModels);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Jo1 || (Jo1 = {}));
    var bH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.automated !== void 0) return Q.automated(B.automated);
            if (B.human !== void 0) return Q.human(B.human);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(bH1 || (bH1 = {}));
    var p8Q = {
            OPTIMIZED: "optimized",
            STANDARD: "standard"
        },
        Xo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.bedrockModel !== void 0) return Q.bedrockModel(B.bedrockModel);
            if (B.precomputedInferenceSource !== void 0) return Q.precomputedInferenceSource(B.precomputedInferenceSource);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Xo1 || (Xo1 = {}));
    var i8Q = {
            BYTE_CONTENT: "BYTE_CONTENT",
            S3: "S3"
        },
        n8Q = {
            QUERY_DECOMPOSITION: "QUERY_DECOMPOSITION"
        },
        a8Q = {
            BOOLEAN: "BOOLEAN",
            NUMBER: "NUMBER",
            STRING: "STRING",
            STRING_LIST: "STRING_LIST"
        },
        s8Q = {
            HYBRID: "HYBRID",
            SEMANTIC: "SEMANTIC"
        },
        r8Q = {
            ALL: "ALL",
            SELECTIVE: "SELECTIVE"
        },
        Vo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.fieldsToInclude !== void 0) return Q.fieldsToInclude(B.fieldsToInclude);
            if (B.fieldsToExclude !== void 0) return Q.fieldsToExclude(B.fieldsToExclude);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Vo1 || (Vo1 = {}));
    var o8Q = {
            BEDROCK_RERANKING_MODEL: "BEDROCK_RERANKING_MODEL"
        },
        t8Q = {
            EXTERNAL_SOURCES: "EXTERNAL_SOURCES",
            KNOWLEDGE_BASE: "KNOWLEDGE_BASE"
        },
        Ko1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.retrieveSourceConfig !== void 0) return Q.retrieveSourceConfig(B.retrieveSourceConfig);
            if (B.retrieveAndGenerateSourceConfig !== void 0) return Q.retrieveAndGenerateSourceConfig(B.retrieveAndGenerateSourceConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Ko1 || (Ko1 = {}));
    var e8Q = {
            AUTOMATED: "Automated",
            HUMAN: "Human"
        },
        A5Q = {
            CREATION_TIME: "CreationTime"
        },
        B5Q = {
            BLOCK: "BLOCK",
            NONE: "NONE"
        },
        Q5Q = {
            IMAGE: "IMAGE",
            TEXT: "TEXT"
        },
        Z5Q = {
            HIGH: "HIGH",
            LOW: "LOW",
            MEDIUM: "MEDIUM",
            NONE: "NONE"
        },
        D5Q = {
            HATE: "HATE",
            INSULTS: "INSULTS",
            MISCONDUCT: "MISCONDUCT",
            PROMPT_ATTACK: "PROMPT_ATTACK",
            SEXUAL: "SEXUAL",
            VIOLENCE: "VIOLENCE"
        },
        G5Q = {
            CLASSIC: "CLASSIC",
            STANDARD: "STANDARD"
        },
        F5Q = {
            BLOCK: "BLOCK",
            NONE: "NONE"
        },
        I5Q = {
            GROUNDING: "GROUNDING",
            RELEVANCE: "RELEVANCE"
        },
        Y5Q = {
            ANONYMIZE: "ANONYMIZE",
            BLOCK: "BLOCK",
            NONE: "NONE"
        },
        W5Q = {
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
        J5Q = {
            CLASSIC: "CLASSIC",
            STANDARD: "STANDARD"
        },
        X5Q = {
            BLOCK: "BLOCK",
            NONE: "NONE"
        },
        V5Q = {
            DENY: "DENY"
        },
        K5Q = {
            BLOCK: "BLOCK",
            NONE: "NONE"
        },
        C5Q = {
            PROFANITY: "PROFANITY"
        },
        H5Q = {
            CREATING: "CREATING",
            DELETING: "DELETING",
            FAILED: "FAILED",
            READY: "READY",
            UPDATING: "UPDATING",
            VERSIONING: "VERSIONING"
        },
        Co1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.copyFrom !== void 0) return Q.copyFrom(B.copyFrom);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Co1 || (Co1 = {}));
    var z5Q = {
            ACTIVE: "ACTIVE"
        },
        E5Q = {
            APPLICATION: "APPLICATION",
            SYSTEM_DEFINED: "SYSTEM_DEFINED"
        },
        U5Q = {
            COMPLETED: "Completed",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress"
        },
        w5Q = {
            COMPLETED: "Completed",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress"
        },
        $5Q = {
            JSONL: "JSONL"
        },
        Ho1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.s3InputDataConfig !== void 0) return Q.s3InputDataConfig(B.s3InputDataConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(Ho1 || (Ho1 = {}));
    var zo1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.s3OutputDataConfig !== void 0) return Q.s3OutputDataConfig(B.s3OutputDataConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(zo1 || (zo1 = {}));
    var q5Q = {
            COMPLETED: "Completed",
            EXPIRED: "Expired",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress",
            PARTIALLY_COMPLETED: "PartiallyCompleted",
            SCHEDULED: "Scheduled",
            STOPPED: "Stopped",
            STOPPING: "Stopping",
            SUBMITTED: "Submitted",
            VALIDATING: "Validating"
        },
        N5Q = {
            CONTINUED_PRE_TRAINING: "CONTINUED_PRE_TRAINING",
            DISTILLATION: "DISTILLATION",
            FINE_TUNING: "FINE_TUNING"
        },
        L5Q = {
            ON_DEMAND: "ON_DEMAND",
            PROVISIONED: "PROVISIONED"
        },
        M5Q = {
            EMBEDDING: "EMBEDDING",
            IMAGE: "IMAGE",
            TEXT: "TEXT"
        },
        R5Q = {
            ACTIVE: "ACTIVE",
            LEGACY: "LEGACY"
        },
        O5Q = {
            AVAILABLE: "AVAILABLE"
        },
        T5Q = {
            CUSTOM: "custom",
            DEFAULT: "default"
        },
        P5Q = {
            ONE_MONTH: "OneMonth",
            SIX_MONTHS: "SixMonths"
        },
        S5Q = {
            CREATING: "Creating",
            FAILED: "Failed",
            IN_SERVICE: "InService",
            UPDATING: "Updating"
        },
        j5Q = {
            CREATION_TIME: "CreationTime"
        },
        y5Q = {
            AUTHORIZED: "AUTHORIZED",
            NOT_AUTHORIZED: "NOT_AUTHORIZED"
        },
        Eo1 = p((A) => ({
            ...A,
            ...A.equals && {
                equals: x.SENSITIVE_STRING
            },
            ...A.notEquals && {
                notEquals: x.SENSITIVE_STRING
            }
        }), "RequestMetadataBaseFiltersFilterSensitiveLog"),
        hIA = p((A) => {
            if (A.equals !== void 0) return {
                equals: x.SENSITIVE_STRING
            };
            if (A.notEquals !== void 0) return {
                notEquals: x.SENSITIVE_STRING
            };
            if (A.andAll !== void 0) return {
                andAll: A.andAll.map((B) => Eo1(B))
            };
            if (A.orAll !== void 0) return {
                orAll: A.orAll.map((B) => Eo1(B))
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "RequestMetadataFiltersFilterSensitiveLog"),
        gIA = p((A) => ({
            ...A,
            ...A.invocationLogSource && {
                invocationLogSource: A.invocationLogSource
            },
            ...A.requestMetadataFilters && {
                requestMetadataFilters: hIA(A.requestMetadataFilters)
            }
        }), "InvocationLogsConfigFilterSensitiveLog"),
        cH1 = p((A) => ({
            ...A,
            ...A.invocationLogsConfig && {
                invocationLogsConfig: gIA(A.invocationLogsConfig)
            }
        }), "TrainingDataConfigFilterSensitiveLog"),
        uIA = p((A) => ({
            ...A,
            ...A.trainingDataConfig && {
                trainingDataConfig: cH1(A.trainingDataConfig)
            },
            ...A.customizationConfig && {
                customizationConfig: A.customizationConfig
            }
        }), "GetCustomModelResponseFilterSensitiveLog"),
        mIA = p((A) => ({
            ...A,
            ...A.jobIdentifiers && {
                jobIdentifiers: x.SENSITIVE_STRING
            }
        }), "BatchDeleteEvaluationJobRequestFilterSensitiveLog"),
        dIA = p((A) => ({
            ...A,
            ...A.jobIdentifier && {
                jobIdentifier: x.SENSITIVE_STRING
            }
        }), "BatchDeleteEvaluationJobErrorFilterSensitiveLog"),
        cIA = p((A) => ({
            ...A,
            ...A.jobIdentifier && {
                jobIdentifier: x.SENSITIVE_STRING
            }
        }), "BatchDeleteEvaluationJobItemFilterSensitiveLog"),
        lIA = p((A) => ({
            ...A,
            ...A.errors && {
                errors: A.errors.map((B) => dIA(B))
            },
            ...A.evaluationJobs && {
                evaluationJobs: A.evaluationJobs.map((B) => cIA(B))
            }
        }), "BatchDeleteEvaluationJobResponseFilterSensitiveLog"),
        k5Q = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.ratingScale && {
                ratingScale: A.ratingScale.map((B) => B)
            }
        }), "CustomMetricDefinitionFilterSensitiveLog"),
        pIA = p((A) => {
            if (A.customMetricDefinition !== void 0) return {
                customMetricDefinition: x.SENSITIVE_STRING
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "AutomatedEvaluationCustomMetricSourceFilterSensitiveLog"),
        iIA = p((A) => ({
            ...A,
            ...A.customMetrics && {
                customMetrics: A.customMetrics.map((B) => pIA(B))
            }
        }), "AutomatedEvaluationCustomMetricConfigFilterSensitiveLog"),
        nIA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.datasetLocation && {
                datasetLocation: A.datasetLocation
            }
        }), "EvaluationDatasetFilterSensitiveLog"),
        wo1 = p((A) => ({
            ...A,
            ...A.dataset && {
                dataset: nIA(A.dataset)
            },
            ...A.metricNames && {
                metricNames: x.SENSITIVE_STRING
            }
        }), "EvaluationDatasetMetricConfigFilterSensitiveLog"),
        aIA = p((A) => ({
            ...A,
            ...A.datasetMetricConfigs && {
                datasetMetricConfigs: A.datasetMetricConfigs.map((B) => wo1(B))
            },
            ...A.evaluatorModelConfig && {
                evaluatorModelConfig: A.evaluatorModelConfig
            },
            ...A.customMetricConfig && {
                customMetricConfig: iIA(A.customMetricConfig)
            }
        }), "AutomatedEvaluationConfigFilterSensitiveLog"),
        sIA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "HumanEvaluationCustomMetricFilterSensitiveLog"),
        rIA = p((A) => ({
            ...A,
            ...A.instructions && {
                instructions: x.SENSITIVE_STRING
            }
        }), "HumanWorkflowConfigFilterSensitiveLog"),
        oIA = p((A) => ({
            ...A,
            ...A.humanWorkflowConfig && {
                humanWorkflowConfig: rIA(A.humanWorkflowConfig)
            },
            ...A.customMetrics && {
                customMetrics: A.customMetrics.map((B) => sIA(B))
            },
            ...A.datasetMetricConfigs && {
                datasetMetricConfigs: A.datasetMetricConfigs.map((B) => wo1(B))
            }
        }), "HumanEvaluationConfigFilterSensitiveLog"),
        $o1 = p((A) => {
            if (A.automated !== void 0) return {
                automated: aIA(A.automated)
            };
            if (A.human !== void 0) return {
                human: oIA(A.human)
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "EvaluationConfigFilterSensitiveLog"),
        tIA = p((A) => ({
            ...A,
            ...A.inferenceParams && {
                inferenceParams: x.SENSITIVE_STRING
            }
        }), "EvaluationBedrockModelFilterSensitiveLog"),
        eIA = p((A) => {
            if (A.bedrockModel !== void 0) return {
                bedrockModel: tIA(A.bedrockModel)
            };
            if (A.precomputedInferenceSource !== void 0) return {
                precomputedInferenceSource: A.precomputedInferenceSource
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "EvaluationModelConfigFilterSensitiveLog"),
        qo1 = p((A) => ({
            ...A,
            ...A.textPromptTemplate && {
                textPromptTemplate: x.SENSITIVE_STRING
            }
        }), "PromptTemplateFilterSensitiveLog"),
        AYA = p((A) => ({
            ...A,
            ...A.promptTemplate && {
                promptTemplate: qo1(A.promptTemplate)
            }
        }), "ExternalSourcesGenerationConfigurationFilterSensitiveLog"),
        BYA = p((A) => ({
            ...A,
            ...A.identifier && {
                identifier: x.SENSITIVE_STRING
            },
            ...A.data && {
                data: x.SENSITIVE_STRING
            }
        }), "ByteContentDocFilterSensitiveLog"),
        QYA = p((A) => ({
            ...A,
            ...A.byteContent && {
                byteContent: BYA(A.byteContent)
            }
        }), "ExternalSourceFilterSensitiveLog"),
        ZYA = p((A) => ({
            ...A,
            ...A.sources && {
                sources: A.sources.map((B) => QYA(B))
            },
            ...A.generationConfiguration && {
                generationConfiguration: AYA(A.generationConfiguration)
            }
        }), "ExternalSourcesRetrieveAndGenerateConfigurationFilterSensitiveLog"),
        DYA = p((A) => ({
            ...A,
            ...A.promptTemplate && {
                promptTemplate: qo1(A.promptTemplate)
            }
        }), "GenerationConfigurationFilterSensitiveLog"),
        _5Q = p((A) => ({
            ...A
        }), "MetadataAttributeSchemaFilterSensitiveLog"),
        GYA = p((A) => ({
            ...A,
            ...A.metadataAttributes && {
                metadataAttributes: x.SENSITIVE_STRING
            }
        }), "ImplicitFilterConfigurationFilterSensitiveLog"),
        FYA = p((A) => {
            if (A.fieldsToInclude !== void 0) return {
                fieldsToInclude: x.SENSITIVE_STRING
            };
            if (A.fieldsToExclude !== void 0) return {
                fieldsToExclude: x.SENSITIVE_STRING
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "RerankingMetadataSelectiveModeConfigurationFilterSensitiveLog"),
        IYA = p((A) => ({
            ...A,
            ...A.selectiveModeConfiguration && {
                selectiveModeConfiguration: FYA(A.selectiveModeConfiguration)
            }
        }), "MetadataConfigurationForRerankingFilterSensitiveLog"),
        YYA = p((A) => ({
            ...A,
            ...A.metadataConfiguration && {
                metadataConfiguration: IYA(A.metadataConfiguration)
            }
        }), "VectorSearchBedrockRerankingConfigurationFilterSensitiveLog"),
        WYA = p((A) => ({
            ...A,
            ...A.bedrockRerankingConfiguration && {
                bedrockRerankingConfiguration: YYA(A.bedrockRerankingConfiguration)
            }
        }), "VectorSearchRerankingConfigurationFilterSensitiveLog"),
        JYA = p((A) => ({
            ...A,
            ...A.jobIdentifier && {
                jobIdentifier: x.SENSITIVE_STRING
            }
        }), "GetEvaluationJobRequestFilterSensitiveLog"),
        XYA = p((A) => ({
            ...A,
            ...A.jobIdentifier && {
                jobIdentifier: x.SENSITIVE_STRING
            }
        }), "StopEvaluationJobRequestFilterSensitiveLog"),
        VYA = p((A) => ({
            ...A,
            ...A.inputModalities && {
                inputModalities: x.SENSITIVE_STRING
            },
            ...A.outputModalities && {
                outputModalities: x.SENSITIVE_STRING
            },
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailContentFilterConfigFilterSensitiveLog"),
        KYA = p((A) => ({
            ...A,
            ...A.tierName && {
                tierName: x.SENSITIVE_STRING
            }
        }), "GuardrailContentFiltersTierConfigFilterSensitiveLog"),
        No1 = p((A) => ({
            ...A,
            ...A.filtersConfig && {
                filtersConfig: A.filtersConfig.map((B) => VYA(B))
            },
            ...A.tierConfig && {
                tierConfig: KYA(A.tierConfig)
            }
        }), "GuardrailContentPolicyConfigFilterSensitiveLog"),
        CYA = p((A) => ({
            ...A,
            ...A.action && {
                action: x.SENSITIVE_STRING
            }
        }), "GuardrailContextualGroundingFilterConfigFilterSensitiveLog"),
        Lo1 = p((A) => ({
            ...A,
            ...A.filtersConfig && {
                filtersConfig: A.filtersConfig.map((B) => CYA(B))
            }
        }), "GuardrailContextualGroundingPolicyConfigFilterSensitiveLog"),
        HYA = p((A) => ({
            ...A,
            ...A.tierName && {
                tierName: x.SENSITIVE_STRING
            }
        }), "GuardrailTopicsTierConfigFilterSensitiveLog"),
        zYA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.definition && {
                definition: x.SENSITIVE_STRING
            },
            ...A.examples && {
                examples: x.SENSITIVE_STRING
            },
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailTopicConfigFilterSensitiveLog"),
        Mo1 = p((A) => ({
            ...A,
            ...A.topicsConfig && {
                topicsConfig: A.topicsConfig.map((B) => zYA(B))
            },
            ...A.tierConfig && {
                tierConfig: HYA(A.tierConfig)
            }
        }), "GuardrailTopicPolicyConfigFilterSensitiveLog"),
        EYA = p((A) => ({
            ...A,
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailManagedWordsConfigFilterSensitiveLog"),
        UYA = p((A) => ({
            ...A,
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailWordConfigFilterSensitiveLog"),
        Ro1 = p((A) => ({
            ...A,
            ...A.wordsConfig && {
                wordsConfig: A.wordsConfig.map((B) => UYA(B))
            },
            ...A.managedWordListsConfig && {
                managedWordListsConfig: A.managedWordListsConfig.map((B) => EYA(B))
            }
        }), "GuardrailWordPolicyConfigFilterSensitiveLog"),
        wYA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.description && {
                description: x.SENSITIVE_STRING
            },
            ...A.topicPolicyConfig && {
                topicPolicyConfig: Mo1(A.topicPolicyConfig)
            },
            ...A.contentPolicyConfig && {
                contentPolicyConfig: No1(A.contentPolicyConfig)
            },
            ...A.wordPolicyConfig && {
                wordPolicyConfig: Ro1(A.wordPolicyConfig)
            },
            ...A.contextualGroundingPolicyConfig && {
                contextualGroundingPolicyConfig: Lo1(A.contextualGroundingPolicyConfig)
            },
            ...A.blockedInputMessaging && {
                blockedInputMessaging: x.SENSITIVE_STRING
            },
            ...A.blockedOutputsMessaging && {
                blockedOutputsMessaging: x.SENSITIVE_STRING
            }
        }), "CreateGuardrailRequestFilterSensitiveLog"),
        $YA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "CreateGuardrailVersionRequestFilterSensitiveLog"),
        qYA = p((A) => ({
            ...A,
            ...A.inputModalities && {
                inputModalities: x.SENSITIVE_STRING
            },
            ...A.outputModalities && {
                outputModalities: x.SENSITIVE_STRING
            },
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailContentFilterFilterSensitiveLog"),
        NYA = p((A) => ({
            ...A,
            ...A.tierName && {
                tierName: x.SENSITIVE_STRING
            }
        }), "GuardrailContentFiltersTierFilterSensitiveLog"),
        LYA = p((A) => ({
            ...A,
            ...A.filters && {
                filters: A.filters.map((B) => qYA(B))
            },
            ...A.tier && {
                tier: NYA(A.tier)
            }
        }), "GuardrailContentPolicyFilterSensitiveLog"),
        MYA = p((A) => ({
            ...A,
            ...A.action && {
                action: x.SENSITIVE_STRING
            }
        }), "GuardrailContextualGroundingFilterFilterSensitiveLog"),
        RYA = p((A) => ({
            ...A,
            ...A.filters && {
                filters: A.filters.map((B) => MYA(B))
            }
        }), "GuardrailContextualGroundingPolicyFilterSensitiveLog"),
        OYA = p((A) => ({
            ...A,
            ...A.tierName && {
                tierName: x.SENSITIVE_STRING
            }
        }), "GuardrailTopicsTierFilterSensitiveLog"),
        TYA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.definition && {
                definition: x.SENSITIVE_STRING
            },
            ...A.examples && {
                examples: x.SENSITIVE_STRING
            },
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailTopicFilterSensitiveLog"),
        PYA = p((A) => ({
            ...A,
            ...A.topics && {
                topics: A.topics.map((B) => TYA(B))
            },
            ...A.tier && {
                tier: OYA(A.tier)
            }
        }), "GuardrailTopicPolicyFilterSensitiveLog"),
        SYA = p((A) => ({
            ...A,
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailManagedWordsFilterSensitiveLog"),
        jYA = p((A) => ({
            ...A,
            ...A.inputAction && {
                inputAction: x.SENSITIVE_STRING
            },
            ...A.outputAction && {
                outputAction: x.SENSITIVE_STRING
            }
        }), "GuardrailWordFilterSensitiveLog"),
        yYA = p((A) => ({
            ...A,
            ...A.words && {
                words: A.words.map((B) => jYA(B))
            },
            ...A.managedWordLists && {
                managedWordLists: A.managedWordLists.map((B) => SYA(B))
            }
        }), "GuardrailWordPolicyFilterSensitiveLog"),
        kYA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.description && {
                description: x.SENSITIVE_STRING
            },
            ...A.topicPolicy && {
                topicPolicy: PYA(A.topicPolicy)
            },
            ...A.contentPolicy && {
                contentPolicy: LYA(A.contentPolicy)
            },
            ...A.wordPolicy && {
                wordPolicy: yYA(A.wordPolicy)
            },
            ...A.contextualGroundingPolicy && {
                contextualGroundingPolicy: RYA(A.contextualGroundingPolicy)
            },
            ...A.statusReasons && {
                statusReasons: x.SENSITIVE_STRING
            },
            ...A.failureRecommendations && {
                failureRecommendations: x.SENSITIVE_STRING
            },
            ...A.blockedInputMessaging && {
                blockedInputMessaging: x.SENSITIVE_STRING
            },
            ...A.blockedOutputsMessaging && {
                blockedOutputsMessaging: x.SENSITIVE_STRING
            }
        }), "GetGuardrailResponseFilterSensitiveLog"),
        _YA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "GuardrailSummaryFilterSensitiveLog"),
        xYA = p((A) => ({
            ...A,
            ...A.guardrails && {
                guardrails: A.guardrails.map((B) => _YA(B))
            }
        }), "ListGuardrailsResponseFilterSensitiveLog"),
        vYA = p((A) => ({
            ...A,
            ...A.name && {
                name: x.SENSITIVE_STRING
            },
            ...A.description && {
                description: x.SENSITIVE_STRING
            },
            ...A.topicPolicyConfig && {
                topicPolicyConfig: Mo1(A.topicPolicyConfig)
            },
            ...A.contentPolicyConfig && {
                contentPolicyConfig: No1(A.contentPolicyConfig)
            },
            ...A.wordPolicyConfig && {
                wordPolicyConfig: Ro1(A.wordPolicyConfig)
            },
            ...A.contextualGroundingPolicyConfig && {
                contextualGroundingPolicyConfig: Lo1(A.contextualGroundingPolicyConfig)
            },
            ...A.blockedInputMessaging && {
                blockedInputMessaging: x.SENSITIVE_STRING
            },
            ...A.blockedOutputsMessaging && {
                blockedOutputsMessaging: x.SENSITIVE_STRING
            }
        }), "UpdateGuardrailRequestFilterSensitiveLog"),
        bYA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            },
            ...A.modelSource && {
                modelSource: A.modelSource
            }
        }), "CreateInferenceProfileRequestFilterSensitiveLog"),
        fYA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "GetInferenceProfileResponseFilterSensitiveLog"),
        hYA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "InferenceProfileSummaryFilterSensitiveLog"),
        gYA = p((A) => ({
            ...A,
            ...A.inferenceProfileSummaries && {
                inferenceProfileSummaries: A.inferenceProfileSummaries.map((B) => hYA(B))
            }
        }), "ListInferenceProfilesResponseFilterSensitiveLog"),
        uYA = p((A) => ({
            ...A,
            ...A.message && {
                message: x.SENSITIVE_STRING
            },
            ...A.inputDataConfig && {
                inputDataConfig: A.inputDataConfig
            },
            ...A.outputDataConfig && {
                outputDataConfig: A.outputDataConfig
            }
        }), "GetModelInvocationJobResponseFilterSensitiveLog"),
        mYA = p((A) => ({
            ...A,
            ...A.message && {
                message: x.SENSITIVE_STRING
            },
            ...A.inputDataConfig && {
                inputDataConfig: A.inputDataConfig
            },
            ...A.outputDataConfig && {
                outputDataConfig: A.outputDataConfig
            }
        }), "ModelInvocationJobSummaryFilterSensitiveLog"),
        dYA = p((A) => ({
            ...A,
            ...A.invocationJobSummaries && {
                invocationJobSummaries: A.invocationJobSummaries.map((B) => mYA(B))
            }
        }), "ListModelInvocationJobsResponseFilterSensitiveLog"),
        cYA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "CreatePromptRouterRequestFilterSensitiveLog"),
        lYA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "GetPromptRouterResponseFilterSensitiveLog"),
        pYA = p((A) => ({
            ...A,
            ...A.description && {
                description: x.SENSITIVE_STRING
            }
        }), "PromptRouterSummaryFilterSensitiveLog"),
        iYA = p((A) => ({
            ...A,
            ...A.promptRouterSummaries && {
                promptRouterSummaries: A.promptRouterSummaries.map((B) => pYA(B))
            }
        }), "ListPromptRoutersResponseFilterSensitiveLog"),
        VB = YI(),
        Jz = T91(),
        x5Q = {
            AVAILABLE: "AVAILABLE",
            NOT_AVAILABLE: "NOT_AVAILABLE"
        },
        v5Q = {
            AVAILABLE: "AVAILABLE",
            NOT_AVAILABLE: "NOT_AVAILABLE"
        },
        b5Q = {
            ALL: "ALL",
            PUBLIC: "PUBLIC"
        },
        f5Q = {
            COMPLETED: "Completed",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress",
            STOPPED: "Stopped",
            STOPPING: "Stopping"
        },
        h5Q = {
            COMPLETED: "Completed",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress",
            NOT_STARTED: "NotStarted",
            STOPPED: "Stopped",
            STOPPING: "Stopping"
        },
        g5Q = {
            COMPLETED: "Completed",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress",
            STOPPED: "Stopped",
            STOPPING: "Stopping"
        },
        fH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.equals !== void 0) return Q.equals(B.equals);
            if (B.notEquals !== void 0) return Q.notEquals(B.notEquals);
            if (B.greaterThan !== void 0) return Q.greaterThan(B.greaterThan);
            if (B.greaterThanOrEquals !== void 0) return Q.greaterThanOrEquals(B.greaterThanOrEquals);
            if (B.lessThan !== void 0) return Q.lessThan(B.lessThan);
            if (B.lessThanOrEquals !== void 0) return Q.lessThanOrEquals(B.lessThanOrEquals);
            if (B.in !== void 0) return Q.in(B.in);
            if (B.notIn !== void 0) return Q.notIn(B.notIn);
            if (B.startsWith !== void 0) return Q.startsWith(B.startsWith);
            if (B.listContains !== void 0) return Q.listContains(B.listContains);
            if (B.stringContains !== void 0) return Q.stringContains(B.stringContains);
            if (B.andAll !== void 0) return Q.andAll(B.andAll);
            if (B.orAll !== void 0) return Q.orAll(B.orAll);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(fH1 || (fH1 = {}));
    var hH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.retrieveConfig !== void 0) return Q.retrieveConfig(B.retrieveConfig);
            if (B.retrieveAndGenerateConfig !== void 0) return Q.retrieveAndGenerateConfig(B.retrieveAndGenerateConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(hH1 || (hH1 = {}));
    var gH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.knowledgeBaseConfig !== void 0) return Q.knowledgeBaseConfig(B.knowledgeBaseConfig);
            if (B.precomputedRagSourceConfig !== void 0) return Q.precomputedRagSourceConfig(B.precomputedRagSourceConfig);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(gH1 || (gH1 = {}));
    var uH1;
    ((A) => {
        A.visit = p((B, Q) => {
            if (B.models !== void 0) return Q.models(B.models);
            if (B.ragConfigs !== void 0) return Q.ragConfigs(B.ragConfigs);
            return Q._(B.$unknown[0], B.$unknown[1])
        }, "visit")
    })(uH1 || (uH1 = {}));
    var nYA = p((A) => ({
            ...A,
            ...A.trainingDataConfig && {
                trainingDataConfig: cH1(A.trainingDataConfig)
            },
            ...A.customizationConfig && {
                customizationConfig: A.customizationConfig
            }
        }), "CreateModelCustomizationJobRequestFilterSensitiveLog"),
        aYA = p((A) => ({
            ...A,
            ...A.trainingDataConfig && {
                trainingDataConfig: cH1(A.trainingDataConfig)
            },
            ...A.customizationConfig && {
                customizationConfig: A.customizationConfig
            }
        }), "GetModelCustomizationJobResponseFilterSensitiveLog"),
        u5Q = p((A) => {
            if (A.equals !== void 0) return {
                equals: A.equals
            };
            if (A.notEquals !== void 0) return {
                notEquals: A.notEquals
            };
            if (A.greaterThan !== void 0) return {
                greaterThan: A.greaterThan
            };
            if (A.greaterThanOrEquals !== void 0) return {
                greaterThanOrEquals: A.greaterThanOrEquals
            };
            if (A.lessThan !== void 0) return {
                lessThan: A.lessThan
            };
            if (A.lessThanOrEquals !== void 0) return {
                lessThanOrEquals: A.lessThanOrEquals
            };
            if (A.in !== void 0) return {
                in: A.in
            };
            if (A.notIn !== void 0) return {
                notIn: A.notIn
            };
            if (A.startsWith !== void 0) return {
                startsWith: A.startsWith
            };
            if (A.listContains !== void 0) return {
                listContains: A.listContains
            };
            if (A.stringContains !== void 0) return {
                stringContains: A.stringContains
            };
            if (A.andAll !== void 0) return {
                andAll: x.SENSITIVE_STRING
            };
            if (A.orAll !== void 0) return {
                orAll: x.SENSITIVE_STRING
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "RetrievalFilterFilterSensitiveLog"),
        sYA = p((A) => ({
            ...A,
            ...A.filter && {
                filter: x.SENSITIVE_STRING
            },
            ...A.implicitFilterConfiguration && {
                implicitFilterConfiguration: GYA(A.implicitFilterConfiguration)
            },
            ...A.rerankingConfiguration && {
                rerankingConfiguration: WYA(A.rerankingConfiguration)
            }
        }), "KnowledgeBaseVectorSearchConfigurationFilterSensitiveLog"),
        Oo1 = p((A) => ({
            ...A,
            ...A.vectorSearchConfiguration && {
                vectorSearchConfiguration: sYA(A.vectorSearchConfiguration)
            }
        }), "KnowledgeBaseRetrievalConfigurationFilterSensitiveLog"),
        rYA = p((A) => ({
            ...A,
            ...A.retrievalConfiguration && {
                retrievalConfiguration: Oo1(A.retrievalConfiguration)
            },
            ...A.generationConfiguration && {
                generationConfiguration: DYA(A.generationConfiguration)
            }
        }), "KnowledgeBaseRetrieveAndGenerateConfigurationFilterSensitiveLog"),
        oYA = p((A) => ({
            ...A,
            ...A.knowledgeBaseRetrievalConfiguration && {
                knowledgeBaseRetrievalConfiguration: Oo1(A.knowledgeBaseRetrievalConfiguration)
            }
        }), "RetrieveConfigFilterSensitiveLog"),
        tYA = p((A) => ({
            ...A,
            ...A.knowledgeBaseConfiguration && {
                knowledgeBaseConfiguration: rYA(A.knowledgeBaseConfiguration)
            },
            ...A.externalSourcesConfiguration && {
                externalSourcesConfiguration: ZYA(A.externalSourcesConfiguration)
            }
        }), "RetrieveAndGenerateConfigurationFilterSensitiveLog"),
        eYA = p((A) => {
            if (A.retrieveConfig !== void 0) return {
                retrieveConfig: oYA(A.retrieveConfig)
            };
            if (A.retrieveAndGenerateConfig !== void 0) return {
                retrieveAndGenerateConfig: tYA(A.retrieveAndGenerateConfig)
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "KnowledgeBaseConfigFilterSensitiveLog"),
        AWA = p((A) => {
            if (A.knowledgeBaseConfig !== void 0) return {
                knowledgeBaseConfig: eYA(A.knowledgeBaseConfig)
            };
            if (A.precomputedRagSourceConfig !== void 0) return {
                precomputedRagSourceConfig: A.precomputedRagSourceConfig
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "RAGConfigFilterSensitiveLog"),
        To1 = p((A) => {
            if (A.models !== void 0) return {
                models: A.models.map((B) => eIA(B))
            };
            if (A.ragConfigs !== void 0) return {
                ragConfigs: A.ragConfigs.map((B) => AWA(B))
            };
            if (A.$unknown !== void 0) return {
                [A.$unknown[0]]: "UNKNOWN"
            }
        }, "EvaluationInferenceConfigFilterSensitiveLog"),
        BWA = p((A) => ({
            ...A,
            ...A.jobDescription && {
                jobDescription: x.SENSITIVE_STRING
            },
            ...A.evaluationConfig && {
                evaluationConfig: $o1(A.evaluationConfig)
            },
            ...A.inferenceConfig && {
                inferenceConfig: To1(A.inferenceConfig)
            }
        }), "CreateEvaluationJobRequestFilterSensitiveLog"),
        QWA = p((A) => ({
            ...A,
            ...A.jobDescription && {
                jobDescription: x.SENSITIVE_STRING
            },
            ...A.evaluationConfig && {
                evaluationConfig: $o1(A.evaluationConfig)
            },
            ...A.inferenceConfig && {
                inferenceConfig: To1(A.inferenceConfig)
            }
        }), "GetEvaluationJobResponseFilterSensitiveLog"),
        m5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/evaluation-jobs/batch-delete");
            let D;
            return D = JSON.stringify(x.take(A, {
                jobIdentifiers: p((G) => x._json(G), "jobIdentifiers")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_BatchDeleteEvaluationJobCommand"),
        d5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/custom-models/create-custom-model");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                modelKmsKeyArn: [],
                modelName: [],
                modelSourceConfig: p((G) => x._json(G), "modelSourceConfig"),
                modelTags: p((G) => x._json(G), "modelTags"),
                roleArn: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateCustomModelCommand"),
        c5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/evaluation-jobs");
            let D;
            return D = JSON.stringify(x.take(A, {
                applicationType: [],
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                customerEncryptionKeyId: [],
                evaluationConfig: p((G) => PZQ(G, B), "evaluationConfig"),
                inferenceConfig: p((G) => SZQ(G, B), "inferenceConfig"),
                jobDescription: [],
                jobName: [],
                jobTags: p((G) => x._json(G), "jobTags"),
                outputDataConfig: p((G) => x._json(G), "outputDataConfig"),
                roleArn: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateEvaluationJobCommand"),
        l5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/create-foundation-model-agreement");
            let D;
            return D = JSON.stringify(x.take(A, {
                modelId: [],
                offerToken: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateFoundationModelAgreementCommand"),
        p5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/guardrails");
            let D;
            return D = JSON.stringify(x.take(A, {
                blockedInputMessaging: [],
                blockedOutputsMessaging: [],
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                contentPolicyConfig: p((G) => x._json(G), "contentPolicyConfig"),
                contextualGroundingPolicyConfig: p((G) => ZWA(G, B), "contextualGroundingPolicyConfig"),
                crossRegionConfig: p((G) => x._json(G), "crossRegionConfig"),
                description: [],
                kmsKeyId: [],
                name: [],
                sensitiveInformationPolicyConfig: p((G) => x._json(G), "sensitiveInformationPolicyConfig"),
                tags: p((G) => x._json(G), "tags"),
                topicPolicyConfig: p((G) => x._json(G), "topicPolicyConfig"),
                wordPolicyConfig: p((G) => x._json(G), "wordPolicyConfig")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateGuardrailCommand"),
        i5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/guardrails/{guardrailIdentifier}"), Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", !1);
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                description: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateGuardrailVersionCommand"),
        n5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/inference-profiles");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                description: [],
                inferenceProfileName: [],
                modelSource: p((G) => x._json(G), "modelSource"),
                tags: p((G) => x._json(G), "tags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateInferenceProfileCommand"),
        a5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/marketplace-model/endpoints");
            let D;
            return D = JSON.stringify(x.take(A, {
                acceptEula: [],
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                endpointConfig: p((G) => x._json(G), "endpointConfig"),
                endpointName: [],
                modelSourceIdentifier: [],
                tags: p((G) => x._json(G), "tags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateMarketplaceModelEndpointCommand"),
        s5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/model-copy-jobs");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                modelKmsKeyId: [],
                sourceModelArn: [],
                targetModelName: [],
                targetModelTags: p((G) => x._json(G), "targetModelTags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateModelCopyJobCommand"),
        r5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/model-customization-jobs");
            let D;
            return D = JSON.stringify(x.take(A, {
                baseModelIdentifier: [],
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                customModelKmsKeyId: [],
                customModelName: [],
                customModelTags: p((G) => x._json(G), "customModelTags"),
                customizationConfig: p((G) => x._json(G), "customizationConfig"),
                customizationType: [],
                hyperParameters: p((G) => x._json(G), "hyperParameters"),
                jobName: [],
                jobTags: p((G) => x._json(G), "jobTags"),
                outputDataConfig: p((G) => x._json(G), "outputDataConfig"),
                roleArn: [],
                trainingDataConfig: p((G) => x._json(G), "trainingDataConfig"),
                validationDataConfig: p((G) => x._json(G), "validationDataConfig"),
                vpcConfig: p((G) => x._json(G), "vpcConfig")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateModelCustomizationJobCommand"),
        o5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/model-import-jobs");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [],
                importedModelKmsKeyId: [],
                importedModelName: [],
                importedModelTags: p((G) => x._json(G), "importedModelTags"),
                jobName: [],
                jobTags: p((G) => x._json(G), "jobTags"),
                modelDataSource: p((G) => x._json(G), "modelDataSource"),
                roleArn: [],
                vpcConfig: p((G) => x._json(G), "vpcConfig")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateModelImportJobCommand"),
        t5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/model-invocation-job");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                inputDataConfig: p((G) => x._json(G), "inputDataConfig"),
                jobName: [],
                modelId: [],
                outputDataConfig: p((G) => x._json(G), "outputDataConfig"),
                roleArn: [],
                tags: p((G) => x._json(G), "tags"),
                timeoutDurationInHours: [],
                vpcConfig: p((G) => x._json(G), "vpcConfig")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateModelInvocationJobCommand"),
        e5Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/prompt-routers");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                description: [],
                fallbackModel: p((G) => x._json(G), "fallbackModel"),
                models: p((G) => x._json(G), "models"),
                promptRouterName: [],
                routingCriteria: p((G) => aZQ(G, B), "routingCriteria"),
                tags: p((G) => x._json(G), "tags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreatePromptRouterCommand"),
        A3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/provisioned-model-throughput");
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                commitmentDuration: [],
                modelId: [],
                modelUnits: [],
                provisionedModelName: [],
                tags: p((G) => x._json(G), "tags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateProvisionedModelThroughputCommand"),
        B3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/custom-models/{modelIdentifier}"), Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeleteCustomModelCommand"),
        Q3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/delete-foundation-model-agreement");
            let D;
            return D = JSON.stringify(x.take(A, {
                modelId: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_DeleteFoundationModelAgreementCommand"),
        Z3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/guardrails/{guardrailIdentifier}"), Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", !1);
            let D = x.map({
                    [mH1]: [, A[mH1]]
                }),
                G;
            return Q.m("DELETE").h(Z).q(D).b(G), Q.build()
        }, "se_DeleteGuardrailCommand"),
        D3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/imported-models/{modelIdentifier}"), Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeleteImportedModelCommand"),
        G3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/inference-profiles/{inferenceProfileIdentifier}"), Q.p("inferenceProfileIdentifier", () => A.inferenceProfileIdentifier, "{inferenceProfileIdentifier}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeleteInferenceProfileCommand"),
        F3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/marketplace-model/endpoints/{endpointArn}"), Q.p("endpointArn", () => A.endpointArn, "{endpointArn}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeleteMarketplaceModelEndpointCommand"),
        I3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/logging/modelinvocations");
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeleteModelInvocationLoggingConfigurationCommand"),
        Y3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/prompt-routers/{promptRouterArn}"), Q.p("promptRouterArn", () => A.promptRouterArn, "{promptRouterArn}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeletePromptRouterCommand"),
        W3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/provisioned-model-throughput/{provisionedModelId}"), Q.p("provisionedModelId", () => A.provisionedModelId, "{provisionedModelId}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeleteProvisionedModelThroughputCommand"),
        J3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/marketplace-model/endpoints/{endpointArn}/registration"), Q.p("endpointArn", () => A.endpointArn, "{endpointArn}", !1);
            let D;
            return Q.m("DELETE").h(Z).b(D), Q.build()
        }, "se_DeregisterMarketplaceModelEndpointCommand"),
        X3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/custom-models/{modelIdentifier}"), Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetCustomModelCommand"),
        V3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/evaluation-jobs/{jobIdentifier}"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetEvaluationJobCommand"),
        K3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/foundation-models/{modelIdentifier}"), Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetFoundationModelCommand"),
        C3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/foundation-model-availability/{modelId}"), Q.p("modelId", () => A.modelId, "{modelId}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetFoundationModelAvailabilityCommand"),
        H3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/guardrails/{guardrailIdentifier}"), Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", !1);
            let D = x.map({
                    [mH1]: [, A[mH1]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_GetGuardrailCommand"),
        z3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/imported-models/{modelIdentifier}"), Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetImportedModelCommand"),
        E3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/inference-profiles/{inferenceProfileIdentifier}"), Q.p("inferenceProfileIdentifier", () => A.inferenceProfileIdentifier, "{inferenceProfileIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetInferenceProfileCommand"),
        U3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/marketplace-model/endpoints/{endpointArn}"), Q.p("endpointArn", () => A.endpointArn, "{endpointArn}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetMarketplaceModelEndpointCommand"),
        w3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-copy-jobs/{jobArn}"), Q.p("jobArn", () => A.jobArn, "{jobArn}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetModelCopyJobCommand"),
        $3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-customization-jobs/{jobIdentifier}"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetModelCustomizationJobCommand"),
        q3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-import-jobs/{jobIdentifier}"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetModelImportJobCommand"),
        N3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-invocation-job/{jobIdentifier}"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetModelInvocationJobCommand"),
        L3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/logging/modelinvocations");
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetModelInvocationLoggingConfigurationCommand"),
        M3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/prompt-routers/{promptRouterArn}"), Q.p("promptRouterArn", () => A.promptRouterArn, "{promptRouterArn}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetPromptRouterCommand"),
        R3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/provisioned-model-throughput/{provisionedModelId}"), Q.p("provisionedModelId", () => A.provisionedModelId, "{provisionedModelId}", !1);
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetProvisionedModelThroughputCommand"),
        O3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/use-case-for-model-access");
            let D;
            return Q.m("GET").h(Z).b(D), Q.build()
        }, "se_GetUseCaseForModelAccessCommand"),
        T3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/custom-models");
            let D = x.map({
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [EV]: [, A[EV]],
                    [HIA]: [, A[HIA]],
                    [UIA]: [, A[UIA]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]],
                    [$IA]: [() => A.isOwned !== void 0, () => A[$IA].toString()],
                    [NIA]: [, A[NIA]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListCustomModelsCommand"),
        P3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/evaluation-jobs");
            let D = x.map({
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [Wz]: [, A[Wz]],
                    [VIA]: [, A[VIA]],
                    [EV]: [, A[EV]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListEvaluationJobsCommand"),
        S3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/list-foundation-model-agreement-offers/{modelId}"), Q.p("modelId", () => A.modelId, "{modelId}", !1);
            let D = x.map({
                    [LIA]: [, A[LIA]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListFoundationModelAgreementOffersCommand"),
        j3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/foundation-models");
            let D = x.map({
                    [EIA]: [, A[EIA]],
                    [KIA]: [, A[KIA]],
                    [zIA]: [, A[zIA]],
                    [CIA]: [, A[CIA]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListFoundationModelsCommand"),
        y3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/guardrails");
            let D = x.map({
                    [wIA]: [, A[wIA]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListGuardrailsCommand"),
        k3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/imported-models");
            let D = x.map({
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [EV]: [, A[EV]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListImportedModelsCommand"),
        _3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/inference-profiles");
            let D = x.map({
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [Uo1]: [, A[YGQ]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListInferenceProfilesCommand"),
        x3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/marketplace-model/endpoints");
            let D = x.map({
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [FGQ]: [, A[GGQ]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListMarketplaceModelEndpointsCommand"),
        v3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-copy-jobs");
            let D = x.map({
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [Wz]: [, A[Wz]],
                    [MIA]: [, A[MIA]],
                    [RIA]: [, A[RIA]],
                    [IGQ]: [, A[WGQ]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListModelCopyJobsCommand"),
        b3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-customization-jobs");
            let D = x.map({
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [Wz]: [, A[Wz]],
                    [EV]: [, A[EV]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListModelCustomizationJobsCommand"),
        f3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-import-jobs");
            let D = x.map({
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [Wz]: [, A[Wz]],
                    [EV]: [, A[EV]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListModelImportJobsCommand"),
        h3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-invocation-jobs");
            let D = x.map({
                    [OIA]: [() => A.submitTimeAfter !== void 0, () => x.serializeDateTime(A[OIA]).toString()],
                    [TIA]: [() => A.submitTimeBefore !== void 0, () => x.serializeDateTime(A[TIA]).toString()],
                    [Wz]: [, A[Wz]],
                    [EV]: [, A[EV]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListModelInvocationJobsCommand"),
        g3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/prompt-routers");
            let D = x.map({
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [Uo1]: [, A[Uo1]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListPromptRoutersCommand"),
        u3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/provisioned-model-throughputs");
            let D = x.map({
                    [HV]: [() => A.creationTimeAfter !== void 0, () => x.serializeDateTime(A[HV]).toString()],
                    [zV]: [() => A.creationTimeBefore !== void 0, () => x.serializeDateTime(A[zV]).toString()],
                    [Wz]: [, A[Wz]],
                    [qIA]: [, A[qIA]],
                    [EV]: [, A[EV]],
                    [YZ]: [() => A.maxResults !== void 0, () => A[YZ].toString()],
                    [WZ]: [, A[WZ]],
                    [uW]: [, A[uW]],
                    [mW]: [, A[mW]]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListProvisionedModelThroughputsCommand"),
        m3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/listTagsForResource");
            let D;
            return D = JSON.stringify(x.take(A, {
                resourceARN: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_ListTagsForResourceCommand"),
        d3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/logging/modelinvocations");
            let D;
            return D = JSON.stringify(x.take(A, {
                loggingConfig: p((G) => x._json(G), "loggingConfig")
            })), Q.m("PUT").h(Z).b(D), Q.build()
        }, "se_PutModelInvocationLoggingConfigurationCommand"),
        c3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/use-case-for-model-access");
            let D;
            return D = JSON.stringify(x.take(A, {
                formData: p((G) => B.base64Encoder(G), "formData")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_PutUseCaseForModelAccessCommand"),
        l3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/marketplace-model/endpoints/{endpointIdentifier}/registration"), Q.p("endpointIdentifier", () => A.endpointIdentifier, "{endpointIdentifier}", !1);
            let D;
            return D = JSON.stringify(x.take(A, {
                modelSourceIdentifier: []
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_RegisterMarketplaceModelEndpointCommand"),
        p3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/evaluation-job/{jobIdentifier}/stop"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_StopEvaluationJobCommand"),
        i3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-customization-jobs/{jobIdentifier}/stop"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_StopModelCustomizationJobCommand"),
        n3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {};
            Q.bp("/model-invocation-job/{jobIdentifier}/stop"), Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", !1);
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_StopModelInvocationJobCommand"),
        a3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/tagResource");
            let D;
            return D = JSON.stringify(x.take(A, {
                resourceARN: [],
                tags: p((G) => x._json(G), "tags")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_TagResourceCommand"),
        s3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/untagResource");
            let D;
            return D = JSON.stringify(x.take(A, {
                resourceARN: [],
                tagKeys: p((G) => x._json(G), "tagKeys")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_UntagResourceCommand"),
        r3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/guardrails/{guardrailIdentifier}"), Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", !1);
            let D;
            return D = JSON.stringify(x.take(A, {
                blockedInputMessaging: [],
                blockedOutputsMessaging: [],
                contentPolicyConfig: p((G) => x._json(G), "contentPolicyConfig"),
                contextualGroundingPolicyConfig: p((G) => ZWA(G, B), "contextualGroundingPolicyConfig"),
                crossRegionConfig: p((G) => x._json(G), "crossRegionConfig"),
                description: [],
                kmsKeyId: [],
                name: [],
                sensitiveInformationPolicyConfig: p((G) => x._json(G), "sensitiveInformationPolicyConfig"),
                topicPolicyConfig: p((G) => x._json(G), "topicPolicyConfig"),
                wordPolicyConfig: p((G) => x._json(G), "wordPolicyConfig")
            })), Q.m("PUT").h(Z).b(D), Q.build()
        }, "se_UpdateGuardrailCommand"),
        o3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/marketplace-model/endpoints/{endpointArn}"), Q.p("endpointArn", () => A.endpointArn, "{endpointArn}", !1);
            let D;
            return D = JSON.stringify(x.take(A, {
                clientRequestToken: [!0, (G) => G ?? Jz.v4()],
                endpointConfig: p((G) => x._json(G), "endpointConfig")
            })), Q.m("PATCH").h(Z).b(D), Q.build()
        }, "se_UpdateMarketplaceModelEndpointCommand"),
        t3Q = p(async (A, B) => {
            let Q = N2.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/provisioned-model-throughput/{provisionedModelId}"), Q.p("provisionedModelId", () => A.provisionedModelId, "{provisionedModelId}", !1);
            let D;
            return D = JSON.stringify(x.take(A, {
                desiredModelId: [],
                desiredProvisionedModelName: []
            })), Q.m("PATCH").h(Z).b(D), Q.build()
        }, "se_UpdateProvisionedModelThroughputCommand"),
        e3Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    errors: x._json,
                    evaluationJobs: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_BatchDeleteEvaluationJobCommand"),
        A7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateCustomModelCommand"),
        B7Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    jobArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateEvaluationJobCommand"),
        Q7Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelId: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateFoundationModelAgreementCommand"),
        Z7Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    createdAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "createdAt"),
                    guardrailArn: x.expectString,
                    guardrailId: x.expectString,
                    version: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateGuardrailCommand"),
        D7Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    guardrailId: x.expectString,
                    version: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateGuardrailVersionCommand"),
        G7Q = p(async (A, B) => {
            if (A.statusCode !== 201 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    inferenceProfileArn: x.expectString,
                    status: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateInferenceProfileCommand"),
        F7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    marketplaceModelEndpoint: p((G) => lH1(G, B), "marketplaceModelEndpoint")
                });
            return Object.assign(Q, D), Q
        }, "de_CreateMarketplaceModelEndpointCommand"),
        I7Q = p(async (A, B) => {
            if (A.statusCode !== 201 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    jobArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateModelCopyJobCommand"),
        Y7Q = p(async (A, B) => {
            if (A.statusCode !== 201 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    jobArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateModelCustomizationJobCommand"),
        W7Q = p(async (A, B) => {
            if (A.statusCode !== 201 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    jobArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateModelImportJobCommand"),
        J7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    jobArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateModelInvocationJobCommand"),
        X7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    promptRouterArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreatePromptRouterCommand"),
        V7Q = p(async (A, B) => {
            if (A.statusCode !== 201 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    provisionedModelArn: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateProvisionedModelThroughputCommand"),
        K7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteCustomModelCommand"),
        C7Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteFoundationModelAgreementCommand"),
        H7Q = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteGuardrailCommand"),
        z7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteImportedModelCommand"),
        E7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteInferenceProfileCommand"),
        U7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteMarketplaceModelEndpointCommand"),
        w7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteModelInvocationLoggingConfigurationCommand"),
        $7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeletePromptRouterCommand"),
        q7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeleteProvisionedModelThroughputCommand"),
        N7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_DeregisterMarketplaceModelEndpointCommand"),
        L7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    baseModelArn: x.expectString,
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    customizationConfig: p((G) => x._json(VB.awsExpectUnion(G)), "customizationConfig"),
                    customizationType: x.expectString,
                    failureMessage: x.expectString,
                    hyperParameters: x._json,
                    jobArn: x.expectString,
                    jobName: x.expectString,
                    modelArn: x.expectString,
                    modelKmsKeyArn: x.expectString,
                    modelName: x.expectString,
                    modelStatus: x.expectString,
                    outputDataConfig: x._json,
                    trainingDataConfig: x._json,
                    trainingMetrics: p((G) => VWA(G, B), "trainingMetrics"),
                    validationDataConfig: x._json,
                    validationMetrics: p((G) => KWA(G, B), "validationMetrics")
                });
            return Object.assign(Q, D), Q
        }, "de_GetCustomModelCommand"),
        M7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    applicationType: x.expectString,
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    customerEncryptionKeyId: x.expectString,
                    evaluationConfig: p((G) => WDQ(VB.awsExpectUnion(G), B), "evaluationConfig"),
                    failureMessages: x._json,
                    inferenceConfig: p((G) => JDQ(VB.awsExpectUnion(G), B), "inferenceConfig"),
                    jobArn: x.expectString,
                    jobDescription: x.expectString,
                    jobName: x.expectString,
                    jobType: x.expectString,
                    lastModifiedTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "lastModifiedTime"),
                    outputDataConfig: x._json,
                    roleArn: x.expectString,
                    status: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_GetEvaluationJobCommand"),
        R7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelDetails: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetFoundationModelCommand"),
        O7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    agreementAvailability: x._json,
                    authorizationStatus: x.expectString,
                    entitlementAvailability: x.expectString,
                    modelId: x.expectString,
                    regionAvailability: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_GetFoundationModelAvailabilityCommand"),
        T7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    blockedInputMessaging: x.expectString,
                    blockedOutputsMessaging: x.expectString,
                    contentPolicy: x._json,
                    contextualGroundingPolicy: p((G) => qDQ(G, B), "contextualGroundingPolicy"),
                    createdAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "createdAt"),
                    crossRegionDetails: x._json,
                    description: x.expectString,
                    failureRecommendations: x._json,
                    guardrailArn: x.expectString,
                    guardrailId: x.expectString,
                    kmsKeyArn: x.expectString,
                    name: x.expectString,
                    sensitiveInformationPolicy: x._json,
                    status: x.expectString,
                    statusReasons: x._json,
                    topicPolicy: x._json,
                    updatedAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "updatedAt"),
                    version: x.expectString,
                    wordPolicy: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetGuardrailCommand"),
        P7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    customModelUnits: x._json,
                    instructSupported: x.expectBoolean,
                    jobArn: x.expectString,
                    jobName: x.expectString,
                    modelArchitecture: x.expectString,
                    modelArn: x.expectString,
                    modelDataSource: p((G) => x._json(VB.awsExpectUnion(G)), "modelDataSource"),
                    modelKmsKeyArn: x.expectString,
                    modelName: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_GetImportedModelCommand"),
        S7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    createdAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "createdAt"),
                    description: x.expectString,
                    inferenceProfileArn: x.expectString,
                    inferenceProfileId: x.expectString,
                    inferenceProfileName: x.expectString,
                    models: x._json,
                    status: x.expectString,
                    type: x.expectString,
                    updatedAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "updatedAt")
                });
            return Object.assign(Q, D), Q
        }, "de_GetInferenceProfileCommand"),
        j7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    marketplaceModelEndpoint: p((G) => lH1(G, B), "marketplaceModelEndpoint")
                });
            return Object.assign(Q, D), Q
        }, "de_GetMarketplaceModelEndpointCommand"),
        y7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    failureMessage: x.expectString,
                    jobArn: x.expectString,
                    sourceAccountId: x.expectString,
                    sourceModelArn: x.expectString,
                    sourceModelName: x.expectString,
                    status: x.expectString,
                    targetModelArn: x.expectString,
                    targetModelKmsKeyArn: x.expectString,
                    targetModelName: x.expectString,
                    targetModelTags: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetModelCopyJobCommand"),
        k7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    baseModelArn: x.expectString,
                    clientRequestToken: x.expectString,
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    customizationConfig: p((G) => x._json(VB.awsExpectUnion(G)), "customizationConfig"),
                    customizationType: x.expectString,
                    endTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "endTime"),
                    failureMessage: x.expectString,
                    hyperParameters: x._json,
                    jobArn: x.expectString,
                    jobName: x.expectString,
                    lastModifiedTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "lastModifiedTime"),
                    outputDataConfig: x._json,
                    outputModelArn: x.expectString,
                    outputModelKmsKeyArn: x.expectString,
                    outputModelName: x.expectString,
                    roleArn: x.expectString,
                    status: x.expectString,
                    statusDetails: p((G) => XWA(G, B), "statusDetails"),
                    trainingDataConfig: x._json,
                    trainingMetrics: p((G) => VWA(G, B), "trainingMetrics"),
                    validationDataConfig: x._json,
                    validationMetrics: p((G) => KWA(G, B), "validationMetrics"),
                    vpcConfig: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetModelCustomizationJobCommand"),
        _7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    endTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "endTime"),
                    failureMessage: x.expectString,
                    importedModelArn: x.expectString,
                    importedModelKmsKeyArn: x.expectString,
                    importedModelName: x.expectString,
                    jobArn: x.expectString,
                    jobName: x.expectString,
                    lastModifiedTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "lastModifiedTime"),
                    modelDataSource: p((G) => x._json(VB.awsExpectUnion(G)), "modelDataSource"),
                    roleArn: x.expectString,
                    status: x.expectString,
                    vpcConfig: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetModelImportJobCommand"),
        x7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    clientRequestToken: x.expectString,
                    endTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "endTime"),
                    inputDataConfig: p((G) => x._json(VB.awsExpectUnion(G)), "inputDataConfig"),
                    jobArn: x.expectString,
                    jobExpirationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "jobExpirationTime"),
                    jobName: x.expectString,
                    lastModifiedTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "lastModifiedTime"),
                    message: x.expectString,
                    modelId: x.expectString,
                    outputDataConfig: p((G) => x._json(VB.awsExpectUnion(G)), "outputDataConfig"),
                    roleArn: x.expectString,
                    status: x.expectString,
                    submitTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "submitTime"),
                    timeoutDurationInHours: x.expectInt32,
                    vpcConfig: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetModelInvocationJobCommand"),
        v7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    loggingConfig: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetModelInvocationLoggingConfigurationCommand"),
        b7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    createdAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "createdAt"),
                    description: x.expectString,
                    fallbackModel: x._json,
                    models: x._json,
                    promptRouterArn: x.expectString,
                    promptRouterName: x.expectString,
                    routingCriteria: p((G) => JWA(G, B), "routingCriteria"),
                    status: x.expectString,
                    type: x.expectString,
                    updatedAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "updatedAt")
                });
            return Object.assign(Q, D), Q
        }, "de_GetPromptRouterCommand"),
        f7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    commitmentDuration: x.expectString,
                    commitmentExpirationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "commitmentExpirationTime"),
                    creationTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "creationTime"),
                    desiredModelArn: x.expectString,
                    desiredModelUnits: x.expectInt32,
                    failureMessage: x.expectString,
                    foundationModelArn: x.expectString,
                    lastModifiedTime: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "lastModifiedTime"),
                    modelArn: x.expectString,
                    modelUnits: x.expectInt32,
                    provisionedModelArn: x.expectString,
                    provisionedModelName: x.expectString,
                    status: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_GetProvisionedModelThroughputCommand"),
        h7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    formData: B.base64Decoder
                });
            return Object.assign(Q, D), Q
        }, "de_GetUseCaseForModelAccessCommand"),
        g7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelSummaries: p((G) => IDQ(G, B), "modelSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListCustomModelsCommand"),
        u7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    jobSummaries: p((G) => XDQ(G, B), "jobSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListEvaluationJobsCommand"),
        m7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelId: x.expectString,
                    offers: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListFoundationModelAgreementOffersCommand"),
        d7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelSummaries: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListFoundationModelsCommand"),
        c7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    guardrails: p((G) => NDQ(G, B), "guardrails"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListGuardrailsCommand"),
        l7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelSummaries: p((G) => RDQ(G, B), "modelSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListImportedModelsCommand"),
        p7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    inferenceProfileSummaries: p((G) => ODQ(G, B), "inferenceProfileSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListInferenceProfilesCommand"),
        i7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    marketplaceModelEndpoints: p((G) => yDQ(G, B), "marketplaceModelEndpoints"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListMarketplaceModelEndpointsCommand"),
        n7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelCopyJobSummaries: p((G) => _DQ(G, B), "modelCopyJobSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListModelCopyJobsCommand"),
        a7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelCustomizationJobSummaries: p((G) => vDQ(G, B), "modelCustomizationJobSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListModelCustomizationJobsCommand"),
        s7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    modelImportJobSummaries: p((G) => fDQ(G, B), "modelImportJobSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListModelImportJobsCommand"),
        r7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    invocationJobSummaries: p((G) => gDQ(G, B), "invocationJobSummaries"),
                    nextToken: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListModelInvocationJobsCommand"),
        o7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    nextToken: x.expectString,
                    promptRouterSummaries: p((G) => mDQ(G, B), "promptRouterSummaries")
                });
            return Object.assign(Q, D), Q
        }, "de_ListPromptRoutersCommand"),
        t7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    nextToken: x.expectString,
                    provisionedModelSummaries: p((G) => cDQ(G, B), "provisionedModelSummaries")
                });
            return Object.assign(Q, D), Q
        }, "de_ListProvisionedModelThroughputsCommand"),
        e7Q = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    tags: x._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListTagsForResourceCommand"),
        AZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_PutModelInvocationLoggingConfigurationCommand"),
        BZQ = p(async (A, B) => {
            if (A.statusCode !== 201 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_PutUseCaseForModelAccessCommand"),
        QZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    marketplaceModelEndpoint: p((G) => lH1(G, B), "marketplaceModelEndpoint")
                });
            return Object.assign(Q, D), Q
        }, "de_RegisterMarketplaceModelEndpointCommand"),
        ZZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_StopEvaluationJobCommand"),
        DZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_StopModelCustomizationJobCommand"),
        GZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_StopModelInvocationJobCommand"),
        FZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_TagResourceCommand"),
        IZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_UntagResourceCommand"),
        YZQ = p(async (A, B) => {
            if (A.statusCode !== 202 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    guardrailArn: x.expectString,
                    guardrailId: x.expectString,
                    updatedAt: p((G) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(G)), "updatedAt"),
                    version: x.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_UpdateGuardrailCommand"),
        WZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                    $metadata: p2(A)
                }),
                Z = x.expectNonNull(x.expectObject(await VB.parseJsonBody(A.body, B)), "body"),
                D = x.take(Z, {
                    marketplaceModelEndpoint: p((G) => lH1(G, B), "marketplaceModelEndpoint")
                });
            return Object.assign(Q, D), Q
        }, "de_UpdateMarketplaceModelEndpointCommand"),
        JZQ = p(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return jB(A, B);
            let Q = x.map({
                $metadata: p2(A)
            });
            return await x.collectBody(A.body, B), Q
        }, "de_UpdateProvisionedModelThroughputCommand"),
        jB = p(async (A, B) => {
            let Q = {
                    ...A,
                    body: await VB.parseJsonErrorBody(A.body, B)
                },
                Z = VB.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "AccessDeniedException":
                case "com.amazonaws.bedrock#AccessDeniedException":
                    throw await VZQ(Q, B);
                case "ConflictException":
                case "com.amazonaws.bedrock#ConflictException":
                    throw await KZQ(Q, B);
                case "InternalServerException":
                case "com.amazonaws.bedrock#InternalServerException":
                    throw await CZQ(Q, B);
                case "ResourceNotFoundException":
                case "com.amazonaws.bedrock#ResourceNotFoundException":
                    throw await HZQ(Q, B);
                case "ThrottlingException":
                case "com.amazonaws.bedrock#ThrottlingException":
                    throw await UZQ(Q, B);
                case "ValidationException":
                case "com.amazonaws.bedrock#ValidationException":
                    throw await $ZQ(Q, B);
                case "ServiceQuotaExceededException":
                case "com.amazonaws.bedrock#ServiceQuotaExceededException":
                    throw await zZQ(Q, B);
                case "TooManyTagsException":
                case "com.amazonaws.bedrock#TooManyTagsException":
                    throw await wZQ(Q, B);
                case "ServiceUnavailableException":
                case "com.amazonaws.bedrock#ServiceUnavailableException":
                    throw await EZQ(Q, B);
                default:
                    let D = Q.body;
                    return XZQ({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        XZQ = x.withBaseException(Ew),
        VZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new SIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_AccessDeniedExceptionRes"),
        KZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new xIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_ConflictExceptionRes"),
        CZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new jIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_InternalServerExceptionRes"),
        HZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new yIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_ResourceNotFoundExceptionRes"),
        zZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new vIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_ServiceQuotaExceededExceptionRes"),
        EZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new bIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_ServiceUnavailableExceptionRes"),
        UZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new kIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_ThrottlingExceptionRes"),
        wZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString,
                    resourceName: x.expectString
                });
            Object.assign(Q, D);
            let G = new fIA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_TooManyTagsExceptionRes"),
        $ZQ = p(async (A, B) => {
            let Q = x.map({}),
                Z = A.body,
                D = x.take(Z, {
                    message: x.expectString
                });
            Object.assign(Q, D);
            let G = new _IA({
                $metadata: p2(A),
                ...Q
            });
            return x.decorateServiceException(G, A.body)
        }, "de_ValidationExceptionRes"),
        Po1 = p((A, B) => {
            return Object.entries(A).reduce((Q, [Z, D]) => {
                if (D === null) return Q;
                return Q[Z] = qZQ(D, B), Q
            }, {})
        }, "se_AdditionalModelRequestFields"),
        qZQ = p((A, B) => {
            return A
        }, "se_AdditionalModelRequestFieldsValue"),
        NZQ = p((A, B) => {
            return x.take(A, {
                customMetricConfig: p((Q) => LZQ(Q, B), "customMetricConfig"),
                datasetMetricConfigs: x._json,
                evaluatorModelConfig: x._json
            })
        }, "se_AutomatedEvaluationConfig"),
        LZQ = p((A, B) => {
            return x.take(A, {
                customMetrics: p((Q) => MZQ(Q, B), "customMetrics"),
                evaluatorModelConfig: x._json
            })
        }, "se_AutomatedEvaluationCustomMetricConfig"),
        MZQ = p((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return RZQ(Q, B)
            })
        }, "se_AutomatedEvaluationCustomMetrics"),
        RZQ = p((A, B) => {
            return vH1.visit(A, {
                customMetricDefinition: p((Q) => ({
                    customMetricDefinition: TZQ(Q, B)
                }), "customMetricDefinition"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_AutomatedEvaluationCustomMetricSource"),
        OZQ = p((A, B) => {
            return x.take(A, {
                contentType: [],
                data: B.base64Encoder,
                identifier: []
            })
        }, "se_ByteContentDoc"),
        TZQ = p((A, B) => {
            return x.take(A, {
                instructions: [],
                name: [],
                ratingScale: p((Q) => cZQ(Q, B), "ratingScale")
            })
        }, "se_CustomMetricDefinition"),
        PZQ = p((A, B) => {
            return bH1.visit(A, {
                automated: p((Q) => ({
                    automated: NZQ(Q, B)
                }), "automated"),
                human: p((Q) => ({
                    human: x._json(Q)
                }), "human"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_EvaluationConfig"),
        SZQ = p((A, B) => {
            return uH1.visit(A, {
                models: p((Q) => ({
                    models: x._json(Q)
                }), "models"),
                ragConfigs: p((Q) => ({
                    ragConfigs: dZQ(Q, B)
                }), "ragConfigs"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_EvaluationInferenceConfig"),
        jZQ = p((A, B) => {
            return x.take(A, {
                byteContent: p((Q) => OZQ(Q, B), "byteContent"),
                s3Location: x._json,
                sourceType: []
            })
        }, "se_ExternalSource"),
        yZQ = p((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return jZQ(Q, B)
            })
        }, "se_ExternalSources"),
        kZQ = p((A, B) => {
            return x.take(A, {
                additionalModelRequestFields: p((Q) => Po1(Q, B), "additionalModelRequestFields"),
                guardrailConfiguration: x._json,
                kbInferenceConfig: p((Q) => DWA(Q, B), "kbInferenceConfig"),
                promptTemplate: x._json
            })
        }, "se_ExternalSourcesGenerationConfiguration"),
        _ZQ = p((A, B) => {
            return x.take(A, {
                generationConfiguration: p((Q) => kZQ(Q, B), "generationConfiguration"),
                modelArn: [],
                sources: p((Q) => yZQ(Q, B), "sources")
            })
        }, "se_ExternalSourcesRetrieveAndGenerateConfiguration"),
        Hw = p((A, B) => {
            return x.take(A, {
                key: [],
                value: p((Q) => xZQ(Q, B), "value")
            })
        }, "se_FilterAttribute"),
        xZQ = p((A, B) => {
            return A
        }, "se_FilterValue"),
        vZQ = p((A, B) => {
            return x.take(A, {
                additionalModelRequestFields: p((Q) => Po1(Q, B), "additionalModelRequestFields"),
                guardrailConfiguration: x._json,
                kbInferenceConfig: p((Q) => DWA(Q, B), "kbInferenceConfig"),
                promptTemplate: x._json
            })
        }, "se_GenerationConfiguration"),
        bZQ = p((A, B) => {
            return x.take(A, {
                action: [],
                enabled: [],
                threshold: x.serializeFloat,
                type: []
            })
        }, "se_GuardrailContextualGroundingFilterConfig"),
        fZQ = p((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return bZQ(Q, B)
            })
        }, "se_GuardrailContextualGroundingFiltersConfig"),
        ZWA = p((A, B) => {
            return x.take(A, {
                filtersConfig: p((Q) => fZQ(Q, B), "filtersConfig")
            })
        }, "se_GuardrailContextualGroundingPolicyConfig"),
        DWA = p((A, B) => {
            return x.take(A, {
                textInferenceConfig: p((Q) => sZQ(Q, B), "textInferenceConfig")
            })
        }, "se_KbInferenceConfig"),
        hZQ = p((A, B) => {
            return hH1.visit(A, {
                retrieveAndGenerateConfig: p((Q) => ({
                    retrieveAndGenerateConfig: iZQ(Q, B)
                }), "retrieveAndGenerateConfig"),
                retrieveConfig: p((Q) => ({
                    retrieveConfig: nZQ(Q, B)
                }), "retrieveConfig"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_KnowledgeBaseConfig"),
        GWA = p((A, B) => {
            return x.take(A, {
                vectorSearchConfiguration: p((Q) => uZQ(Q, B), "vectorSearchConfiguration")
            })
        }, "se_KnowledgeBaseRetrievalConfiguration"),
        gZQ = p((A, B) => {
            return x.take(A, {
                generationConfiguration: p((Q) => vZQ(Q, B), "generationConfiguration"),
                knowledgeBaseId: [],
                modelArn: [],
                orchestrationConfiguration: x._json,
                retrievalConfiguration: p((Q) => GWA(Q, B), "retrievalConfiguration")
            })
        }, "se_KnowledgeBaseRetrieveAndGenerateConfiguration"),
        uZQ = p((A, B) => {
            return x.take(A, {
                filter: p((Q) => FWA(Q, B), "filter"),
                implicitFilterConfiguration: x._json,
                numberOfResults: [],
                overrideSearchType: [],
                rerankingConfiguration: p((Q) => tZQ(Q, B), "rerankingConfiguration")
            })
        }, "se_KnowledgeBaseVectorSearchConfiguration"),
        mZQ = p((A, B) => {
            return gH1.visit(A, {
                knowledgeBaseConfig: p((Q) => ({
                    knowledgeBaseConfig: hZQ(Q, B)
                }), "knowledgeBaseConfig"),
                precomputedRagSourceConfig: p((Q) => ({
                    precomputedRagSourceConfig: x._json(Q)
                }), "precomputedRagSourceConfig"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_RAGConfig"),
        dZQ = p((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return mZQ(Q, B)
            })
        }, "se_RagConfigs"),
        cZQ = p((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return lZQ(Q, B)
            })
        }, "se_RatingScale"),
        lZQ = p((A, B) => {
            return x.take(A, {
                definition: [],
                value: p((Q) => pZQ(Q, B), "value")
            })
        }, "se_RatingScaleItem"),
        pZQ = p((A, B) => {
            return xH1.visit(A, {
                floatValue: p((Q) => ({
                    floatValue: x.serializeFloat(Q)
                }), "floatValue"),
                stringValue: p((Q) => ({
                    stringValue: Q
                }), "stringValue"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_RatingScaleItemValue"),
        FWA = p((A, B) => {
            return fH1.visit(A, {
                andAll: p((Q) => ({
                    andAll: JIA(Q, B)
                }), "andAll"),
                equals: p((Q) => ({
                    equals: Hw(Q, B)
                }), "equals"),
                greaterThan: p((Q) => ({
                    greaterThan: Hw(Q, B)
                }), "greaterThan"),
                greaterThanOrEquals: p((Q) => ({
                    greaterThanOrEquals: Hw(Q, B)
                }), "greaterThanOrEquals"),
                in: p((Q) => ({
                    in: Hw(Q, B)
                }), "in"),
                lessThan: p((Q) => ({
                    lessThan: Hw(Q, B)
                }), "lessThan"),
                lessThanOrEquals: p((Q) => ({
                    lessThanOrEquals: Hw(Q, B)
                }), "lessThanOrEquals"),
                listContains: p((Q) => ({
                    listContains: Hw(Q, B)
                }), "listContains"),
                notEquals: p((Q) => ({
                    notEquals: Hw(Q, B)
                }), "notEquals"),
                notIn: p((Q) => ({
                    notIn: Hw(Q, B)
                }), "notIn"),
                orAll: p((Q) => ({
                    orAll: JIA(Q, B)
                }), "orAll"),
                startsWith: p((Q) => ({
                    startsWith: Hw(Q, B)
                }), "startsWith"),
                stringContains: p((Q) => ({
                    stringContains: Hw(Q, B)
                }), "stringContains"),
                _: p((Q, Z) => ({
                    [Q]: Z
                }), "_")
            })
        }, "se_RetrievalFilter"),
        JIA = p((A, B) => {
            return A.filter((Q) => Q != null).map((Q) => {
                return FWA(Q, B)
            })
        }, "se_RetrievalFilterList"),
        iZQ = p((A, B) => {
            return x.take(A, {
                externalSourcesConfiguration: p((Q) => _ZQ(Q, B), "externalSourcesConfiguration"),
                knowledgeBaseConfiguration: p((Q) => gZQ(Q, B), "knowledgeBaseConfiguration"),
                type: []
            })
        }, "se_RetrieveAndGenerateConfiguration"),
        nZQ = p((A, B) => {
            return x.take(A, {
                knowledgeBaseId: [],
                knowledgeBaseRetrievalConfiguration: p((Q) => GWA(Q, B), "knowledgeBaseRetrievalConfiguration")
            })
        }, "se_RetrieveConfig"),
        aZQ = p((A, B) => {
            return x.take(A, {
                responseQualityDifference: x.serializeFloat
            })
        }, "se_RoutingCriteria"),
        sZQ = p((A, B) => {
            return x.take(A, {
                maxTokens: [],
                stopSequences: x._json,
                temperature: x.serializeFloat,
                topP: x.serializeFloat
            })
        }, "se_TextInferenceConfig"),
        rZQ = p((A, B) => {
            return x.take(A, {
                metadataConfiguration: x._json,
                modelConfiguration: p((Q) => oZQ(Q, B), "modelConfiguration"),
                numberOfRerankedResults: []
            })
        }, "se_VectorSearchBedrockRerankingConfiguration"),
        oZQ = p((A, B) => {
            return x.take(A, {
                additionalModelRequestFields: p((Q) => Po1(Q, B), "additionalModelRequestFields"),
                modelArn: []
            })
        }, "se_VectorSearchBedrockRerankingModelConfiguration"),
        tZQ = p((A, B) => {
            return x.take(A, {
                bedrockRerankingConfiguration: p((Q) => rZQ(Q, B), "bedrockRerankingConfiguration"),
                type: []
            })
        }, "se_VectorSearchRerankingConfiguration"),
        So1 = p((A, B) => {
            return Object.entries(A).reduce((Q, [Z, D]) => {
                if (D === null) return Q;
                return Q[Z] = eZQ(D, B), Q
            }, {})
        }, "de_AdditionalModelRequestFields"),
        eZQ = p((A, B) => {
            return A
        }, "de_AdditionalModelRequestFieldsValue"),
        ADQ = p((A, B) => {
            return x.take(A, {
                customMetricConfig: p((Q) => BDQ(Q, B), "customMetricConfig"),
                datasetMetricConfigs: x._json,
                evaluatorModelConfig: p((Q) => x._json(VB.awsExpectUnion(Q)), "evaluatorModelConfig")
            })
        }, "de_AutomatedEvaluationConfig"),
        BDQ = p((A, B) => {
            return x.take(A, {
                customMetrics: p((Q) => QDQ(Q, B), "customMetrics"),
                evaluatorModelConfig: x._json
            })
        }, "de_AutomatedEvaluationCustomMetricConfig"),
        QDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return ZDQ(VB.awsExpectUnion(Z), B)
            })
        }, "de_AutomatedEvaluationCustomMetrics"),
        ZDQ = p((A, B) => {
            if (A.customMetricDefinition != null) return {
                customMetricDefinition: GDQ(A.customMetricDefinition, B)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_AutomatedEvaluationCustomMetricSource"),
        DDQ = p((A, B) => {
            return x.take(A, {
                contentType: x.expectString,
                data: B.base64Decoder,
                identifier: x.expectString
            })
        }, "de_ByteContentDoc"),
        GDQ = p((A, B) => {
            return x.take(A, {
                instructions: x.expectString,
                name: x.expectString,
                ratingScale: p((Q) => nDQ(Q, B), "ratingScale")
            })
        }, "de_CustomMetricDefinition"),
        FDQ = p((A, B) => {
            return x.take(A, {
                baseModelArn: x.expectString,
                baseModelName: x.expectString,
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                customizationType: x.expectString,
                modelArn: x.expectString,
                modelName: x.expectString,
                modelStatus: x.expectString,
                ownerAccountId: x.expectString
            })
        }, "de_CustomModelSummary"),
        IDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return FDQ(Z, B)
            })
        }, "de_CustomModelSummaryList"),
        YDQ = p((A, B) => {
            return x.take(A, {
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                status: x.expectString
            })
        }, "de_DataProcessingDetails"),
        WDQ = p((A, B) => {
            if (A.automated != null) return {
                automated: ADQ(A.automated, B)
            };
            if (A.human != null) return {
                human: x._json(A.human)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_EvaluationConfig"),
        JDQ = p((A, B) => {
            if (A.models != null) return {
                models: x._json(A.models)
            };
            if (A.ragConfigs != null) return {
                ragConfigs: iDQ(A.ragConfigs, B)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_EvaluationInferenceConfig"),
        XDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return VDQ(Z, B)
            })
        }, "de_EvaluationSummaries"),
        VDQ = p((A, B) => {
            return x.take(A, {
                applicationType: x.expectString,
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                customMetricsEvaluatorModelIdentifiers: x._json,
                evaluationTaskTypes: x._json,
                evaluatorModelIdentifiers: x._json,
                inferenceConfigSummary: x._json,
                jobArn: x.expectString,
                jobName: x.expectString,
                jobType: x.expectString,
                modelIdentifiers: x._json,
                ragIdentifiers: x._json,
                status: x.expectString
            })
        }, "de_EvaluationSummary"),
        KDQ = p((A, B) => {
            return x.take(A, {
                byteContent: p((Q) => DDQ(Q, B), "byteContent"),
                s3Location: x._json,
                sourceType: x.expectString
            })
        }, "de_ExternalSource"),
        CDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return KDQ(Z, B)
            })
        }, "de_ExternalSources"),
        HDQ = p((A, B) => {
            return x.take(A, {
                additionalModelRequestFields: p((Q) => So1(Q, B), "additionalModelRequestFields"),
                guardrailConfiguration: x._json,
                kbInferenceConfig: p((Q) => IWA(Q, B), "kbInferenceConfig"),
                promptTemplate: x._json
            })
        }, "de_ExternalSourcesGenerationConfiguration"),
        zDQ = p((A, B) => {
            return x.take(A, {
                generationConfiguration: p((Q) => HDQ(Q, B), "generationConfiguration"),
                modelArn: x.expectString,
                sources: p((Q) => CDQ(Q, B), "sources")
            })
        }, "de_ExternalSourcesRetrieveAndGenerateConfiguration"),
        zw = p((A, B) => {
            return x.take(A, {
                key: x.expectString,
                value: p((Q) => EDQ(Q, B), "value")
            })
        }, "de_FilterAttribute"),
        EDQ = p((A, B) => {
            return A
        }, "de_FilterValue"),
        UDQ = p((A, B) => {
            return x.take(A, {
                additionalModelRequestFields: p((Q) => So1(Q, B), "additionalModelRequestFields"),
                guardrailConfiguration: x._json,
                kbInferenceConfig: p((Q) => IWA(Q, B), "kbInferenceConfig"),
                promptTemplate: x._json
            })
        }, "de_GenerationConfiguration"),
        wDQ = p((A, B) => {
            return x.take(A, {
                action: x.expectString,
                enabled: x.expectBoolean,
                threshold: x.limitedParseDouble,
                type: x.expectString
            })
        }, "de_GuardrailContextualGroundingFilter"),
        $DQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return wDQ(Z, B)
            })
        }, "de_GuardrailContextualGroundingFilters"),
        qDQ = p((A, B) => {
            return x.take(A, {
                filters: p((Q) => $DQ(Q, B), "filters")
            })
        }, "de_GuardrailContextualGroundingPolicy"),
        NDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return LDQ(Z, B)
            })
        }, "de_GuardrailSummaries"),
        LDQ = p((A, B) => {
            return x.take(A, {
                arn: x.expectString,
                createdAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
                crossRegionDetails: x._json,
                description: x.expectString,
                id: x.expectString,
                name: x.expectString,
                status: x.expectString,
                updatedAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "updatedAt"),
                version: x.expectString
            })
        }, "de_GuardrailSummary"),
        MDQ = p((A, B) => {
            return x.take(A, {
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                instructSupported: x.expectBoolean,
                modelArchitecture: x.expectString,
                modelArn: x.expectString,
                modelName: x.expectString
            })
        }, "de_ImportedModelSummary"),
        RDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return MDQ(Z, B)
            })
        }, "de_ImportedModelSummaryList"),
        ODQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return TDQ(Z, B)
            })
        }, "de_InferenceProfileSummaries"),
        TDQ = p((A, B) => {
            return x.take(A, {
                createdAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
                description: x.expectString,
                inferenceProfileArn: x.expectString,
                inferenceProfileId: x.expectString,
                inferenceProfileName: x.expectString,
                models: x._json,
                status: x.expectString,
                type: x.expectString,
                updatedAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "updatedAt")
            })
        }, "de_InferenceProfileSummary"),
        IWA = p((A, B) => {
            return x.take(A, {
                textInferenceConfig: p((Q) => tDQ(Q, B), "textInferenceConfig")
            })
        }, "de_KbInferenceConfig"),
        PDQ = p((A, B) => {
            if (A.retrieveAndGenerateConfig != null) return {
                retrieveAndGenerateConfig: rDQ(A.retrieveAndGenerateConfig, B)
            };
            if (A.retrieveConfig != null) return {
                retrieveConfig: oDQ(A.retrieveConfig, B)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_KnowledgeBaseConfig"),
        YWA = p((A, B) => {
            return x.take(A, {
                vectorSearchConfiguration: p((Q) => jDQ(Q, B), "vectorSearchConfiguration")
            })
        }, "de_KnowledgeBaseRetrievalConfiguration"),
        SDQ = p((A, B) => {
            return x.take(A, {
                generationConfiguration: p((Q) => UDQ(Q, B), "generationConfiguration"),
                knowledgeBaseId: x.expectString,
                modelArn: x.expectString,
                orchestrationConfiguration: x._json,
                retrievalConfiguration: p((Q) => YWA(Q, B), "retrievalConfiguration")
            })
        }, "de_KnowledgeBaseRetrieveAndGenerateConfiguration"),
        jDQ = p((A, B) => {
            return x.take(A, {
                filter: p((Q) => WWA(VB.awsExpectUnion(Q), B), "filter"),
                implicitFilterConfiguration: x._json,
                numberOfResults: x.expectInt32,
                overrideSearchType: x.expectString,
                rerankingConfiguration: p((Q) => DGQ(Q, B), "rerankingConfiguration")
            })
        }, "de_KnowledgeBaseVectorSearchConfiguration"),
        lH1 = p((A, B) => {
            return x.take(A, {
                createdAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
                endpointArn: x.expectString,
                endpointConfig: p((Q) => x._json(VB.awsExpectUnion(Q)), "endpointConfig"),
                endpointStatus: x.expectString,
                endpointStatusMessage: x.expectString,
                modelSourceIdentifier: x.expectString,
                status: x.expectString,
                statusMessage: x.expectString,
                updatedAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "updatedAt")
            })
        }, "de_MarketplaceModelEndpoint"),
        yDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return kDQ(Z, B)
            })
        }, "de_MarketplaceModelEndpointSummaries"),
        kDQ = p((A, B) => {
            return x.take(A, {
                createdAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
                endpointArn: x.expectString,
                modelSourceIdentifier: x.expectString,
                status: x.expectString,
                statusMessage: x.expectString,
                updatedAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "updatedAt")
            })
        }, "de_MarketplaceModelEndpointSummary"),
        _DQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return xDQ(Z, B)
            })
        }, "de_ModelCopyJobSummaries"),
        xDQ = p((A, B) => {
            return x.take(A, {
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                failureMessage: x.expectString,
                jobArn: x.expectString,
                sourceAccountId: x.expectString,
                sourceModelArn: x.expectString,
                sourceModelName: x.expectString,
                status: x.expectString,
                targetModelArn: x.expectString,
                targetModelKmsKeyArn: x.expectString,
                targetModelName: x.expectString,
                targetModelTags: x._json
            })
        }, "de_ModelCopyJobSummary"),
        vDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return bDQ(Z, B)
            })
        }, "de_ModelCustomizationJobSummaries"),
        bDQ = p((A, B) => {
            return x.take(A, {
                baseModelArn: x.expectString,
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                customModelArn: x.expectString,
                customModelName: x.expectString,
                customizationType: x.expectString,
                endTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "endTime"),
                jobArn: x.expectString,
                jobName: x.expectString,
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                status: x.expectString,
                statusDetails: p((Q) => XWA(Q, B), "statusDetails")
            })
        }, "de_ModelCustomizationJobSummary"),
        fDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return hDQ(Z, B)
            })
        }, "de_ModelImportJobSummaries"),
        hDQ = p((A, B) => {
            return x.take(A, {
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                endTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "endTime"),
                importedModelArn: x.expectString,
                importedModelName: x.expectString,
                jobArn: x.expectString,
                jobName: x.expectString,
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                status: x.expectString
            })
        }, "de_ModelImportJobSummary"),
        gDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return uDQ(Z, B)
            })
        }, "de_ModelInvocationJobSummaries"),
        uDQ = p((A, B) => {
            return x.take(A, {
                clientRequestToken: x.expectString,
                endTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "endTime"),
                inputDataConfig: p((Q) => x._json(VB.awsExpectUnion(Q)), "inputDataConfig"),
                jobArn: x.expectString,
                jobExpirationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "jobExpirationTime"),
                jobName: x.expectString,
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                message: x.expectString,
                modelId: x.expectString,
                outputDataConfig: p((Q) => x._json(VB.awsExpectUnion(Q)), "outputDataConfig"),
                roleArn: x.expectString,
                status: x.expectString,
                submitTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "submitTime"),
                timeoutDurationInHours: x.expectInt32,
                vpcConfig: x._json
            })
        }, "de_ModelInvocationJobSummary"),
        mDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return dDQ(Z, B)
            })
        }, "de_PromptRouterSummaries"),
        dDQ = p((A, B) => {
            return x.take(A, {
                createdAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
                description: x.expectString,
                fallbackModel: x._json,
                models: x._json,
                promptRouterArn: x.expectString,
                promptRouterName: x.expectString,
                routingCriteria: p((Q) => JWA(Q, B), "routingCriteria"),
                status: x.expectString,
                type: x.expectString,
                updatedAt: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "updatedAt")
            })
        }, "de_PromptRouterSummary"),
        cDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return lDQ(Z, B)
            })
        }, "de_ProvisionedModelSummaries"),
        lDQ = p((A, B) => {
            return x.take(A, {
                commitmentDuration: x.expectString,
                commitmentExpirationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "commitmentExpirationTime"),
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                desiredModelArn: x.expectString,
                desiredModelUnits: x.expectInt32,
                foundationModelArn: x.expectString,
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                modelArn: x.expectString,
                modelUnits: x.expectInt32,
                provisionedModelArn: x.expectString,
                provisionedModelName: x.expectString,
                status: x.expectString
            })
        }, "de_ProvisionedModelSummary"),
        pDQ = p((A, B) => {
            if (A.knowledgeBaseConfig != null) return {
                knowledgeBaseConfig: PDQ(VB.awsExpectUnion(A.knowledgeBaseConfig), B)
            };
            if (A.precomputedRagSourceConfig != null) return {
                precomputedRagSourceConfig: x._json(VB.awsExpectUnion(A.precomputedRagSourceConfig))
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_RAGConfig"),
        iDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return pDQ(VB.awsExpectUnion(Z), B)
            })
        }, "de_RagConfigs"),
        nDQ = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return aDQ(Z, B)
            })
        }, "de_RatingScale"),
        aDQ = p((A, B) => {
            return x.take(A, {
                definition: x.expectString,
                value: p((Q) => sDQ(VB.awsExpectUnion(Q), B), "value")
            })
        }, "de_RatingScaleItem"),
        sDQ = p((A, B) => {
            if (x.limitedParseFloat32(A.floatValue) !== void 0) return {
                floatValue: x.limitedParseFloat32(A.floatValue)
            };
            if (x.expectString(A.stringValue) !== void 0) return {
                stringValue: x.expectString(A.stringValue)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_RatingScaleItemValue"),
        WWA = p((A, B) => {
            if (A.andAll != null) return {
                andAll: XIA(A.andAll, B)
            };
            if (A.equals != null) return {
                equals: zw(A.equals, B)
            };
            if (A.greaterThan != null) return {
                greaterThan: zw(A.greaterThan, B)
            };
            if (A.greaterThanOrEquals != null) return {
                greaterThanOrEquals: zw(A.greaterThanOrEquals, B)
            };
            if (A.in != null) return {
                in: zw(A.in, B)
            };
            if (A.lessThan != null) return {
                lessThan: zw(A.lessThan, B)
            };
            if (A.lessThanOrEquals != null) return {
                lessThanOrEquals: zw(A.lessThanOrEquals, B)
            };
            if (A.listContains != null) return {
                listContains: zw(A.listContains, B)
            };
            if (A.notEquals != null) return {
                notEquals: zw(A.notEquals, B)
            };
            if (A.notIn != null) return {
                notIn: zw(A.notIn, B)
            };
            if (A.orAll != null) return {
                orAll: XIA(A.orAll, B)
            };
            if (A.startsWith != null) return {
                startsWith: zw(A.startsWith, B)
            };
            if (A.stringContains != null) return {
                stringContains: zw(A.stringContains, B)
            };
            return {
                $unknown: Object.entries(A)[0]
            }
        }, "de_RetrievalFilter"),
        XIA = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return WWA(VB.awsExpectUnion(Z), B)
            })
        }, "de_RetrievalFilterList"),
        rDQ = p((A, B) => {
            return x.take(A, {
                externalSourcesConfiguration: p((Q) => zDQ(Q, B), "externalSourcesConfiguration"),
                knowledgeBaseConfiguration: p((Q) => SDQ(Q, B), "knowledgeBaseConfiguration"),
                type: x.expectString
            })
        }, "de_RetrieveAndGenerateConfiguration"),
        oDQ = p((A, B) => {
            return x.take(A, {
                knowledgeBaseId: x.expectString,
                knowledgeBaseRetrievalConfiguration: p((Q) => YWA(Q, B), "knowledgeBaseRetrievalConfiguration")
            })
        }, "de_RetrieveConfig"),
        JWA = p((A, B) => {
            return x.take(A, {
                responseQualityDifference: x.limitedParseDouble
            })
        }, "de_RoutingCriteria"),
        XWA = p((A, B) => {
            return x.take(A, {
                dataProcessingDetails: p((Q) => YDQ(Q, B), "dataProcessingDetails"),
                trainingDetails: p((Q) => eDQ(Q, B), "trainingDetails"),
                validationDetails: p((Q) => AGQ(Q, B), "validationDetails")
            })
        }, "de_StatusDetails"),
        tDQ = p((A, B) => {
            return x.take(A, {
                maxTokens: x.expectInt32,
                stopSequences: x._json,
                temperature: x.limitedParseFloat32,
                topP: x.limitedParseFloat32
            })
        }, "de_TextInferenceConfig"),
        eDQ = p((A, B) => {
            return x.take(A, {
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                status: x.expectString
            })
        }, "de_TrainingDetails"),
        VWA = p((A, B) => {
            return x.take(A, {
                trainingLoss: x.limitedParseFloat32
            })
        }, "de_TrainingMetrics"),
        AGQ = p((A, B) => {
            return x.take(A, {
                creationTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
                lastModifiedTime: p((Q) => x.expectNonNull(x.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
                status: x.expectString
            })
        }, "de_ValidationDetails"),
        KWA = p((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return BGQ(Z, B)
            })
        }, "de_ValidationMetrics"),
        BGQ = p((A, B) => {
            return x.take(A, {
                validationLoss: x.limitedParseFloat32
            })
        }, "de_ValidatorMetric"),
        QGQ = p((A, B) => {
            return x.take(A, {
                metadataConfiguration: x._json,
                modelConfiguration: p((Q) => ZGQ(Q, B), "modelConfiguration"),
                numberOfRerankedResults: x.expectInt32
            })
        }, "de_VectorSearchBedrockRerankingConfiguration"),
        ZGQ = p((A, B) => {
            return x.take(A, {
                additionalModelRequestFields: p((Q) => So1(Q, B), "additionalModelRequestFields"),
                modelArn: x.expectString
            })
        }, "de_VectorSearchBedrockRerankingModelConfiguration"),
        DGQ = p((A, B) => {
            return x.take(A, {
                bedrockRerankingConfiguration: p((Q) => QGQ(Q, B), "bedrockRerankingConfiguration"),
                type: x.expectString
            })
        }, "de_VectorSearchRerankingConfiguration"),
        p2 = p((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        VIA = "applicationTypeEquals",
        KIA = "byCustomizationType",
        CIA = "byInferenceType",
        HIA = "baseModelArnEquals",
        zIA = "byOutputModality",
        EIA = "byProvider",
        HV = "creationTimeAfter",
        zV = "creationTimeBefore",
        UIA = "foundationModelArnEquals",
        wIA = "guardrailIdentifier",
        mH1 = "guardrailVersion",
        $IA = "isOwned",
        qIA = "modelArnEquals",
        YZ = "maxResults",
        NIA = "modelStatus",
        GGQ = "modelSourceEquals",
        FGQ = "modelSourceIdentifier",
        EV = "nameContains",
        WZ = "nextToken",
        IGQ = "outputModelNameContains",
        LIA = "offerType",
        MIA = "sourceAccountEquals",
        uW = "sortBy",
        Wz = "statusEquals",
        RIA = "sourceModelArnEquals",
        mW = "sortOrder",
        OIA = "submitTimeAfter",
        TIA = "submitTimeBefore",
        Uo1 = "type",
        YGQ = "typeEquals",
        WGQ = "targetModelNameContains",
        CWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "BatchDeleteEvaluationJob", {}).n("BedrockClient", "BatchDeleteEvaluationJobCommand").f(mIA, lIA).ser(m5Q).de(e3Q).build() {
            static {
                p(this, "BatchDeleteEvaluationJobCommand")
            }
        },
        HWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateCustomModel", {}).n("BedrockClient", "CreateCustomModelCommand").f(void 0, void 0).ser(d5Q).de(A7Q).build() {
            static {
                p(this, "CreateCustomModelCommand")
            }
        },
        zWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateEvaluationJob", {}).n("BedrockClient", "CreateEvaluationJobCommand").f(BWA, void 0).ser(c5Q).de(B7Q).build() {
            static {
                p(this, "CreateEvaluationJobCommand")
            }
        },
        EWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateFoundationModelAgreement", {}).n("BedrockClient", "CreateFoundationModelAgreementCommand").f(void 0, void 0).ser(l5Q).de(Q7Q).build() {
            static {
                p(this, "CreateFoundationModelAgreementCommand")
            }
        },
        UWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateGuardrail", {}).n("BedrockClient", "CreateGuardrailCommand").f(wYA, void 0).ser(p5Q).de(Z7Q).build() {
            static {
                p(this, "CreateGuardrailCommand")
            }
        },
        wWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateGuardrailVersion", {}).n("BedrockClient", "CreateGuardrailVersionCommand").f($YA, void 0).ser(i5Q).de(D7Q).build() {
            static {
                p(this, "CreateGuardrailVersionCommand")
            }
        },
        $WA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateInferenceProfile", {}).n("BedrockClient", "CreateInferenceProfileCommand").f(bYA, void 0).ser(n5Q).de(G7Q).build() {
            static {
                p(this, "CreateInferenceProfileCommand")
            }
        },
        qWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateMarketplaceModelEndpoint", {}).n("BedrockClient", "CreateMarketplaceModelEndpointCommand").f(void 0, void 0).ser(a5Q).de(F7Q).build() {
            static {
                p(this, "CreateMarketplaceModelEndpointCommand")
            }
        },
        NWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateModelCopyJob", {}).n("BedrockClient", "CreateModelCopyJobCommand").f(void 0, void 0).ser(s5Q).de(I7Q).build() {
            static {
                p(this, "CreateModelCopyJobCommand")
            }
        },
        LWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateModelCustomizationJob", {}).n("BedrockClient", "CreateModelCustomizationJobCommand").f(nYA, void 0).ser(r5Q).de(Y7Q).build() {
            static {
                p(this, "CreateModelCustomizationJobCommand")
            }
        },
        MWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateModelImportJob", {}).n("BedrockClient", "CreateModelImportJobCommand").f(void 0, void 0).ser(o5Q).de(W7Q).build() {
            static {
                p(this, "CreateModelImportJobCommand")
            }
        },
        RWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateModelInvocationJob", {}).n("BedrockClient", "CreateModelInvocationJobCommand").f(void 0, void 0).ser(t5Q).de(J7Q).build() {
            static {
                p(this, "CreateModelInvocationJobCommand")
            }
        },
        OWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreatePromptRouter", {}).n("BedrockClient", "CreatePromptRouterCommand").f(cYA, void 0).ser(e5Q).de(X7Q).build() {
            static {
                p(this, "CreatePromptRouterCommand")
            }
        },
        TWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "CreateProvisionedModelThroughput", {}).n("BedrockClient", "CreateProvisionedModelThroughputCommand").f(void 0, void 0).ser(A3Q).de(V7Q).build() {
            static {
                p(this, "CreateProvisionedModelThroughputCommand")
            }
        },
        PWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteCustomModel", {}).n("BedrockClient", "DeleteCustomModelCommand").f(void 0, void 0).ser(B3Q).de(K7Q).build() {
            static {
                p(this, "DeleteCustomModelCommand")
            }
        },
        SWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteFoundationModelAgreement", {}).n("BedrockClient", "DeleteFoundationModelAgreementCommand").f(void 0, void 0).ser(Q3Q).de(C7Q).build() {
            static {
                p(this, "DeleteFoundationModelAgreementCommand")
            }
        },
        jWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteGuardrail", {}).n("BedrockClient", "DeleteGuardrailCommand").f(void 0, void 0).ser(Z3Q).de(H7Q).build() {
            static {
                p(this, "DeleteGuardrailCommand")
            }
        },
        yWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteImportedModel", {}).n("BedrockClient", "DeleteImportedModelCommand").f(void 0, void 0).ser(D3Q).de(z7Q).build() {
            static {
                p(this, "DeleteImportedModelCommand")
            }
        },
        kWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteInferenceProfile", {}).n("BedrockClient", "DeleteInferenceProfileCommand").f(void 0, void 0).ser(G3Q).de(E7Q).build() {
            static {
                p(this, "DeleteInferenceProfileCommand")
            }
        },
        _WA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteMarketplaceModelEndpoint", {}).n("BedrockClient", "DeleteMarketplaceModelEndpointCommand").f(void 0, void 0).ser(F3Q).de(U7Q).build() {
            static {
                p(this, "DeleteMarketplaceModelEndpointCommand")
            }
        },
        xWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteModelInvocationLoggingConfiguration", {}).n("BedrockClient", "DeleteModelInvocationLoggingConfigurationCommand").f(void 0, void 0).ser(I3Q).de(w7Q).build() {
            static {
                p(this, "DeleteModelInvocationLoggingConfigurationCommand")
            }
        },
        vWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeletePromptRouter", {}).n("BedrockClient", "DeletePromptRouterCommand").f(void 0, void 0).ser(Y3Q).de($7Q).build() {
            static {
                p(this, "DeletePromptRouterCommand")
            }
        },
        bWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeleteProvisionedModelThroughput", {}).n("BedrockClient", "DeleteProvisionedModelThroughputCommand").f(void 0, void 0).ser(W3Q).de(q7Q).build() {
            static {
                p(this, "DeleteProvisionedModelThroughputCommand")
            }
        },
        fWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "DeregisterMarketplaceModelEndpoint", {}).n("BedrockClient", "DeregisterMarketplaceModelEndpointCommand").f(void 0, void 0).ser(J3Q).de(N7Q).build() {
            static {
                p(this, "DeregisterMarketplaceModelEndpointCommand")
            }
        },
        hWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetCustomModel", {}).n("BedrockClient", "GetCustomModelCommand").f(void 0, uIA).ser(X3Q).de(L7Q).build() {
            static {
                p(this, "GetCustomModelCommand")
            }
        },
        gWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetEvaluationJob", {}).n("BedrockClient", "GetEvaluationJobCommand").f(JYA, QWA).ser(V3Q).de(M7Q).build() {
            static {
                p(this, "GetEvaluationJobCommand")
            }
        },
        uWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetFoundationModelAvailability", {}).n("BedrockClient", "GetFoundationModelAvailabilityCommand").f(void 0, void 0).ser(C3Q).de(O7Q).build() {
            static {
                p(this, "GetFoundationModelAvailabilityCommand")
            }
        },
        mWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetFoundationModel", {}).n("BedrockClient", "GetFoundationModelCommand").f(void 0, void 0).ser(K3Q).de(R7Q).build() {
            static {
                p(this, "GetFoundationModelCommand")
            }
        },
        dWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetGuardrail", {}).n("BedrockClient", "GetGuardrailCommand").f(void 0, kYA).ser(H3Q).de(T7Q).build() {
            static {
                p(this, "GetGuardrailCommand")
            }
        },
        cWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetImportedModel", {}).n("BedrockClient", "GetImportedModelCommand").f(void 0, void 0).ser(z3Q).de(P7Q).build() {
            static {
                p(this, "GetImportedModelCommand")
            }
        },
        lWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetInferenceProfile", {}).n("BedrockClient", "GetInferenceProfileCommand").f(void 0, fYA).ser(E3Q).de(S7Q).build() {
            static {
                p(this, "GetInferenceProfileCommand")
            }
        },
        pWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetMarketplaceModelEndpoint", {}).n("BedrockClient", "GetMarketplaceModelEndpointCommand").f(void 0, void 0).ser(U3Q).de(j7Q).build() {
            static {
                p(this, "GetMarketplaceModelEndpointCommand")
            }
        },
        iWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetModelCopyJob", {}).n("BedrockClient", "GetModelCopyJobCommand").f(void 0, void 0).ser(w3Q).de(y7Q).build() {
            static {
                p(this, "GetModelCopyJobCommand")
            }
        },
        nWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetModelCustomizationJob", {}).n("BedrockClient", "GetModelCustomizationJobCommand").f(void 0, aYA).ser($3Q).de(k7Q).build() {
            static {
                p(this, "GetModelCustomizationJobCommand")
            }
        },
        aWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetModelImportJob", {}).n("BedrockClient", "GetModelImportJobCommand").f(void 0, void 0).ser(q3Q).de(_7Q).build() {
            static {
                p(this, "GetModelImportJobCommand")
            }
        },
        sWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetModelInvocationJob", {}).n("BedrockClient", "GetModelInvocationJobCommand").f(void 0, uYA).ser(N3Q).de(x7Q).build() {
            static {
                p(this, "GetModelInvocationJobCommand")
            }
        },
        rWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetModelInvocationLoggingConfiguration", {}).n("BedrockClient", "GetModelInvocationLoggingConfigurationCommand").f(void 0, void 0).ser(L3Q).de(v7Q).build() {
            static {
                p(this, "GetModelInvocationLoggingConfigurationCommand")
            }
        },
        oWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetPromptRouter", {}).n("BedrockClient", "GetPromptRouterCommand").f(void 0, lYA).ser(M3Q).de(b7Q).build() {
            static {
                p(this, "GetPromptRouterCommand")
            }
        },
        tWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetProvisionedModelThroughput", {}).n("BedrockClient", "GetProvisionedModelThroughputCommand").f(void 0, void 0).ser(R3Q).de(f7Q).build() {
            static {
                p(this, "GetProvisionedModelThroughputCommand")
            }
        },
        eWA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "GetUseCaseForModelAccess", {}).n("BedrockClient", "GetUseCaseForModelAccessCommand").f(void 0, void 0).ser(O3Q).de(h7Q).build() {
            static {
                p(this, "GetUseCaseForModelAccessCommand")
            }
        },
        jo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListCustomModels", {}).n("BedrockClient", "ListCustomModelsCommand").f(void 0, void 0).ser(T3Q).de(g7Q).build() {
            static {
                p(this, "ListCustomModelsCommand")
            }
        },
        yo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListEvaluationJobs", {}).n("BedrockClient", "ListEvaluationJobsCommand").f(void 0, void 0).ser(P3Q).de(u7Q).build() {
            static {
                p(this, "ListEvaluationJobsCommand")
            }
        },
        AJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListFoundationModelAgreementOffers", {}).n("BedrockClient", "ListFoundationModelAgreementOffersCommand").f(void 0, void 0).ser(S3Q).de(m7Q).build() {
            static {
                p(this, "ListFoundationModelAgreementOffersCommand")
            }
        },
        BJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListFoundationModels", {}).n("BedrockClient", "ListFoundationModelsCommand").f(void 0, void 0).ser(j3Q).de(d7Q).build() {
            static {
                p(this, "ListFoundationModelsCommand")
            }
        },
        ko1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListGuardrails", {}).n("BedrockClient", "ListGuardrailsCommand").f(void 0, xYA).ser(y3Q).de(c7Q).build() {
            static {
                p(this, "ListGuardrailsCommand")
            }
        },
        _o1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListImportedModels", {}).n("BedrockClient", "ListImportedModelsCommand").f(void 0, void 0).ser(k3Q).de(l7Q).build() {
            static {
                p(this, "ListImportedModelsCommand")
            }
        },
        xo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListInferenceProfiles", {}).n("BedrockClient", "ListInferenceProfilesCommand").f(void 0, gYA).ser(_3Q).de(p7Q).build() {
            static {
                p(this, "ListInferenceProfilesCommand")
            }
        },
        vo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListMarketplaceModelEndpoints", {}).n("BedrockClient", "ListMarketplaceModelEndpointsCommand").f(void 0, void 0).ser(x3Q).de(i7Q).build() {
            static {
                p(this, "ListMarketplaceModelEndpointsCommand")
            }
        },
        bo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListModelCopyJobs", {}).n("BedrockClient", "ListModelCopyJobsCommand").f(void 0, void 0).ser(v3Q).de(n7Q).build() {
            static {
                p(this, "ListModelCopyJobsCommand")
            }
        },
        fo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListModelCustomizationJobs", {}).n("BedrockClient", "ListModelCustomizationJobsCommand").f(void 0, void 0).ser(b3Q).de(a7Q).build() {
            static {
                p(this, "ListModelCustomizationJobsCommand")
            }
        },
        ho1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListModelImportJobs", {}).n("BedrockClient", "ListModelImportJobsCommand").f(void 0, void 0).ser(f3Q).de(s7Q).build() {
            static {
                p(this, "ListModelImportJobsCommand")
            }
        },
        go1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListModelInvocationJobs", {}).n("BedrockClient", "ListModelInvocationJobsCommand").f(void 0, dYA).ser(h3Q).de(r7Q).build() {
            static {
                p(this, "ListModelInvocationJobsCommand")
            }
        },
        uo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListPromptRouters", {}).n("BedrockClient", "ListPromptRoutersCommand").f(void 0, iYA).ser(g3Q).de(o7Q).build() {
            static {
                p(this, "ListPromptRoutersCommand")
            }
        },
        mo1 = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListProvisionedModelThroughputs", {}).n("BedrockClient", "ListProvisionedModelThroughputsCommand").f(void 0, void 0).ser(u3Q).de(t7Q).build() {
            static {
                p(this, "ListProvisionedModelThroughputsCommand")
            }
        },
        QJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "ListTagsForResource", {}).n("BedrockClient", "ListTagsForResourceCommand").f(void 0, void 0).ser(m3Q).de(e7Q).build() {
            static {
                p(this, "ListTagsForResourceCommand")
            }
        },
        ZJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "PutModelInvocationLoggingConfiguration", {}).n("BedrockClient", "PutModelInvocationLoggingConfigurationCommand").f(void 0, void 0).ser(d3Q).de(AZQ).build() {
            static {
                p(this, "PutModelInvocationLoggingConfigurationCommand")
            }
        },
        DJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "PutUseCaseForModelAccess", {}).n("BedrockClient", "PutUseCaseForModelAccessCommand").f(void 0, void 0).ser(c3Q).de(BZQ).build() {
            static {
                p(this, "PutUseCaseForModelAccessCommand")
            }
        },
        GJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "RegisterMarketplaceModelEndpoint", {}).n("BedrockClient", "RegisterMarketplaceModelEndpointCommand").f(void 0, void 0).ser(l3Q).de(QZQ).build() {
            static {
                p(this, "RegisterMarketplaceModelEndpointCommand")
            }
        },
        FJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "StopEvaluationJob", {}).n("BedrockClient", "StopEvaluationJobCommand").f(XYA, void 0).ser(p3Q).de(ZZQ).build() {
            static {
                p(this, "StopEvaluationJobCommand")
            }
        },
        IJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "StopModelCustomizationJob", {}).n("BedrockClient", "StopModelCustomizationJobCommand").f(void 0, void 0).ser(i3Q).de(DZQ).build() {
            static {
                p(this, "StopModelCustomizationJobCommand")
            }
        },
        YJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "StopModelInvocationJob", {}).n("BedrockClient", "StopModelInvocationJobCommand").f(void 0, void 0).ser(n3Q).de(GZQ).build() {
            static {
                p(this, "StopModelInvocationJobCommand")
            }
        },
        WJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "TagResource", {}).n("BedrockClient", "TagResourceCommand").f(void 0, void 0).ser(a3Q).de(FZQ).build() {
            static {
                p(this, "TagResourceCommand")
            }
        },
        JJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "UntagResource", {}).n("BedrockClient", "UntagResourceCommand").f(void 0, void 0).ser(s3Q).de(IZQ).build() {
            static {
                p(this, "UntagResourceCommand")
            }
        },
        XJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "UpdateGuardrail", {}).n("BedrockClient", "UpdateGuardrailCommand").f(vYA, void 0).ser(r3Q).de(YZQ).build() {
            static {
                p(this, "UpdateGuardrailCommand")
            }
        },
        VJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "UpdateMarketplaceModelEndpoint", {}).n("BedrockClient", "UpdateMarketplaceModelEndpointCommand").f(void 0, void 0).ser(o3Q).de(WZQ).build() {
            static {
                p(this, "UpdateMarketplaceModelEndpointCommand")
            }
        },
        KJA = class extends x.Command.classBuilder().ep(PB).m(function(A, B, Q, Z) {
            return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), wB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AmazonBedrockControlPlaneService", "UpdateProvisionedModelThroughput", {}).n("BedrockClient", "UpdateProvisionedModelThroughputCommand").f(void 0, void 0).ser(t3Q).de(JZQ).build() {
            static {
                p(this, "UpdateProvisionedModelThroughputCommand")
            }
        },
        JGQ = {
            BatchDeleteEvaluationJobCommand: CWA,
            CreateCustomModelCommand: HWA,
            CreateEvaluationJobCommand: zWA,
            CreateFoundationModelAgreementCommand: EWA,
            CreateGuardrailCommand: UWA,
            CreateGuardrailVersionCommand: wWA,
            CreateInferenceProfileCommand: $WA,
            CreateMarketplaceModelEndpointCommand: qWA,
            CreateModelCopyJobCommand: NWA,
            CreateModelCustomizationJobCommand: LWA,
            CreateModelImportJobCommand: MWA,
            CreateModelInvocationJobCommand: RWA,
            CreatePromptRouterCommand: OWA,
            CreateProvisionedModelThroughputCommand: TWA,
            DeleteCustomModelCommand: PWA,
            DeleteFoundationModelAgreementCommand: SWA,
            DeleteGuardrailCommand: jWA,
            DeleteImportedModelCommand: yWA,
            DeleteInferenceProfileCommand: kWA,
            DeleteMarketplaceModelEndpointCommand: _WA,
            DeleteModelInvocationLoggingConfigurationCommand: xWA,
            DeletePromptRouterCommand: vWA,
            DeleteProvisionedModelThroughputCommand: bWA,
            DeregisterMarketplaceModelEndpointCommand: fWA,
            GetCustomModelCommand: hWA,
            GetEvaluationJobCommand: gWA,
            GetFoundationModelCommand: mWA,
            GetFoundationModelAvailabilityCommand: uWA,
            GetGuardrailCommand: dWA,
            GetImportedModelCommand: cWA,
            GetInferenceProfileCommand: lWA,
            GetMarketplaceModelEndpointCommand: pWA,
            GetModelCopyJobCommand: iWA,
            GetModelCustomizationJobCommand: nWA,
            GetModelImportJobCommand: aWA,
            GetModelInvocationJobCommand: sWA,
            GetModelInvocationLoggingConfigurationCommand: rWA,
            GetPromptRouterCommand: oWA,
            GetProvisionedModelThroughputCommand: tWA,
            GetUseCaseForModelAccessCommand: eWA,
            ListCustomModelsCommand: jo1,
            ListEvaluationJobsCommand: yo1,
            ListFoundationModelAgreementOffersCommand: AJA,
            ListFoundationModelsCommand: BJA,
            ListGuardrailsCommand: ko1,
            ListImportedModelsCommand: _o1,
            ListInferenceProfilesCommand: xo1,
            ListMarketplaceModelEndpointsCommand: vo1,
            ListModelCopyJobsCommand: bo1,
            ListModelCustomizationJobsCommand: fo1,
            ListModelImportJobsCommand: ho1,
            ListModelInvocationJobsCommand: go1,
            ListPromptRoutersCommand: uo1,
            ListProvisionedModelThroughputsCommand: mo1,
            ListTagsForResourceCommand: QJA,
            PutModelInvocationLoggingConfigurationCommand: ZJA,
            PutUseCaseForModelAccessCommand: DJA,
            RegisterMarketplaceModelEndpointCommand: GJA,
            StopEvaluationJobCommand: FJA,
            StopModelCustomizationJobCommand: IJA,
            StopModelInvocationJobCommand: YJA,
            TagResourceCommand: WJA,
            UntagResourceCommand: JJA,
            UpdateGuardrailCommand: XJA,
            UpdateMarketplaceModelEndpointCommand: VJA,
            UpdateProvisionedModelThroughputCommand: KJA
        },
        CJA = class extends UV {
            static {
                p(this, "Bedrock")
            }
        };
    x.createAggregatedClient(JGQ, CJA);
    var XGQ = N2.createPaginator(UV, jo1, "nextToken", "nextToken", "maxResults"),
        VGQ = N2.createPaginator(UV, yo1, "nextToken", "nextToken", "maxResults"),
        KGQ = N2.createPaginator(UV, ko1, "nextToken", "nextToken", "maxResults"),
        CGQ = N2.createPaginator(UV, _o1, "nextToken", "nextToken", "maxResults"),
        HGQ = N2.createPaginator(UV, xo1, "nextToken", "nextToken", "maxResults"),
        zGQ = N2.createPaginator(UV, vo1, "nextToken", "nextToken", "maxResults"),
        EGQ = N2.createPaginator(UV, bo1, "nextToken", "nextToken", "maxResults"),
        UGQ = N2.createPaginator(UV, fo1, "nextToken", "nextToken", "maxResults"),
        wGQ = N2.createPaginator(UV, ho1, "nextToken", "nextToken", "maxResults"),
        $GQ = N2.createPaginator(UV, go1, "nextToken", "nextToken", "maxResults"),
        qGQ = N2.createPaginator(UV, uo1, "nextToken", "nextToken", "maxResults"),
        NGQ = N2.createPaginator(UV, mo1, "nextToken", "nextToken", "maxResults")
});