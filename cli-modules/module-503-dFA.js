var dFA = E((uFA) => {
    Object.defineProperty(uFA, "__esModule", {
        value: !0
    });
    uFA.ruleSet = void 0;
    var fFA = "required",
        PN = "fn",
        SN = "argv",
        wi = "ref",
        TFA = !0,
        PFA = "isSet",
        p91 = "booleanEquals",
        Ui = "error",
        l91 = "endpoint",
        dJ = "tree",
        Bo1 = "PartitionResult",
        SFA = {
            [fFA]: !1,
            type: "String"
        },
        jFA = {
            [fFA]: !0,
            default: !1,
            type: "Boolean"
        },
        yFA = {
            [wi]: "Endpoint"
        },
        hFA = {
            [PN]: p91,
            [SN]: [{
                [wi]: "UseFIPS"
            }, !0]
        },
        gFA = {
            [PN]: p91,
            [SN]: [{
                [wi]: "UseDualStack"
            }, !0]
        },
        TN = {},
        kFA = {
            [PN]: "getAttr",
            [SN]: [{
                [wi]: Bo1
            }, "supportsFIPS"]
        },
        _FA = {
            [PN]: p91,
            [SN]: [!0, {
                [PN]: "getAttr",
                [SN]: [{
                    [wi]: Bo1
                }, "supportsDualStack"]
            }]
        },
        xFA = [hFA],
        vFA = [gFA],
        bFA = [{
            [wi]: "Region"
        }],
        o6Q = {
            version: "1.0",
            parameters: {
                Region: SFA,
                UseDualStack: jFA,
                UseFIPS: jFA,
                Endpoint: SFA
            },
            rules: [{
                conditions: [{
                    [PN]: PFA,
                    [SN]: [yFA]
                }],
                rules: [{
                    conditions: xFA,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: Ui
                }, {
                    rules: [{
                        conditions: vFA,
                        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                        type: Ui
                    }, {
                        endpoint: {
                            url: yFA,
                            properties: TN,
                            headers: TN
                        },
                        type: l91
                    }],
                    type: dJ
                }],
                type: dJ
            }, {
                rules: [{
                    conditions: [{
                        [PN]: PFA,
                        [SN]: bFA
                    }],
                    rules: [{
                        conditions: [{
                            [PN]: "aws.partition",
                            [SN]: bFA,
                            assign: Bo1
                        }],
                        rules: [{
                            conditions: [hFA, gFA],
                            rules: [{
                                conditions: [{
                                    [PN]: p91,
                                    [SN]: [TFA, kFA]
                                }, _FA],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                            properties: TN,
                                            headers: TN
                                        },
                                        type: l91
                                    }],
                                    type: dJ
                                }],
                                type: dJ
                            }, {
                                error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                                type: Ui
                            }],
                            type: dJ
                        }, {
                            conditions: xFA,
                            rules: [{
                                conditions: [{
                                    [PN]: p91,
                                    [SN]: [kFA, TFA]
                                }],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock-fips.{Region}.{PartitionResult#dnsSuffix}",
                                            properties: TN,
                                            headers: TN
                                        },
                                        type: l91
                                    }],
                                    type: dJ
                                }],
                                type: dJ
                            }, {
                                error: "FIPS is enabled but this partition does not support FIPS",
                                type: Ui
                            }],
                            type: dJ
                        }, {
                            conditions: vFA,
                            rules: [{
                                conditions: [_FA],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                            properties: TN,
                                            headers: TN
                                        },
                                        type: l91
                                    }],
                                    type: dJ
                                }],
                                type: dJ
                            }, {
                                error: "DualStack is enabled but this partition does not support DualStack",
                                type: Ui
                            }],
                            type: dJ
                        }, {
                            rules: [{
                                endpoint: {
                                    url: "https://bedrock.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: TN,
                                    headers: TN
                                },
                                type: l91
                            }],
                            type: dJ
                        }],
                        type: dJ
                    }],
                    type: dJ
                }, {
                    error: "Invalid Configuration: Missing Region",
                    type: Ui
                }],
                type: dJ
            }]
        };
    uFA.ruleSet = o6Q
});