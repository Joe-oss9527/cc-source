var OqA = E((MqA) => {
    Object.defineProperty(MqA, "__esModule", {
        value: !0
    });
    MqA.ruleSet = void 0;
    var CqA = "required",
        E4 = "type",
        d8 = "fn",
        c8 = "argv",
        py = "ref",
        ZqA = !1,
        de1 = !0,
        ly = "booleanEquals",
        qY = "stringEquals",
        HqA = "sigv4",
        zqA = "sts",
        EqA = "us-east-1",
        JZ = "endpoint",
        DqA = "https://sts.{Region}.{PartitionResult#dnsSuffix}",
        fN = "tree",
        ri = "error",
        le1 = "getAttr",
        GqA = {
            [CqA]: !1,
            [E4]: "String"
        },
        ce1 = {
            [CqA]: !0,
            default: !1,
            [E4]: "Boolean"
        },
        UqA = {
            [py]: "Endpoint"
        },
        FqA = {
            [d8]: "isSet",
            [c8]: [{
                [py]: "Region"
            }]
        },
        NY = {
            [py]: "Region"
        },
        IqA = {
            [d8]: "aws.partition",
            [c8]: [NY],
            assign: "PartitionResult"
        },
        wqA = {
            [py]: "UseFIPS"
        },
        $qA = {
            [py]: "UseDualStack"
        },
        dW = {
            url: "https://sts.amazonaws.com",
            properties: {
                authSchemes: [{
                    name: HqA,
                    signingName: zqA,
                    signingRegion: EqA
                }]
            },
            headers: {}
        },
        rK = {},
        YqA = {
            conditions: [{
                [d8]: qY,
                [c8]: [NY, "aws-global"]
            }],
            [JZ]: dW,
            [E4]: JZ
        },
        qqA = {
            [d8]: ly,
            [c8]: [wqA, !0]
        },
        NqA = {
            [d8]: ly,
            [c8]: [$qA, !0]
        },
        WqA = {
            [d8]: le1,
            [c8]: [{
                [py]: "PartitionResult"
            }, "supportsFIPS"]
        },
        LqA = {
            [py]: "PartitionResult"
        },
        JqA = {
            [d8]: ly,
            [c8]: [!0, {
                [d8]: le1,
                [c8]: [LqA, "supportsDualStack"]
            }]
        },
        XqA = [{
            [d8]: "isSet",
            [c8]: [UqA]
        }],
        VqA = [qqA],
        KqA = [NqA],
        J$Q = {
            version: "1.0",
            parameters: {
                Region: GqA,
                UseDualStack: ce1,
                UseFIPS: ce1,
                Endpoint: GqA,
                UseGlobalEndpoint: ce1
            },
            rules: [{
                conditions: [{
                    [d8]: ly,
                    [c8]: [{
                        [py]: "UseGlobalEndpoint"
                    }, de1]
                }, {
                    [d8]: "not",
                    [c8]: XqA
                }, FqA, IqA, {
                    [d8]: ly,
                    [c8]: [wqA, ZqA]
                }, {
                    [d8]: ly,
                    [c8]: [$qA, ZqA]
                }],
                rules: [{
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "ap-northeast-1"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "ap-south-1"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "ap-southeast-1"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "ap-southeast-2"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, YqA, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "ca-central-1"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "eu-central-1"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "eu-north-1"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "eu-west-1"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "eu-west-2"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "eu-west-3"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "sa-east-1"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, EqA]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "us-east-2"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "us-west-1"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    conditions: [{
                        [d8]: qY,
                        [c8]: [NY, "us-west-2"]
                    }],
                    endpoint: dW,
                    [E4]: JZ
                }, {
                    endpoint: {
                        url: DqA,
                        properties: {
                            authSchemes: [{
                                name: HqA,
                                signingName: zqA,
                                signingRegion: "{Region}"
                            }]
                        },
                        headers: rK
                    },
                    [E4]: JZ
                }],
                [E4]: fN
            }, {
                conditions: XqA,
                rules: [{
                    conditions: VqA,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    [E4]: ri
                }, {
                    conditions: KqA,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    [E4]: ri
                }, {
                    endpoint: {
                        url: UqA,
                        properties: rK,
                        headers: rK
                    },
                    [E4]: JZ
                }],
                [E4]: fN
            }, {
                conditions: [FqA],
                rules: [{
                    conditions: [IqA],
                    rules: [{
                        conditions: [qqA, NqA],
                        rules: [{
                            conditions: [{
                                [d8]: ly,
                                [c8]: [de1, WqA]
                            }, JqA],
                            rules: [{
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: rK,
                                    headers: rK
                                },
                                [E4]: JZ
                            }],
                            [E4]: fN
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            [E4]: ri
                        }],
                        [E4]: fN
                    }, {
                        conditions: VqA,
                        rules: [{
                            conditions: [{
                                [d8]: ly,
                                [c8]: [WqA, de1]
                            }],
                            rules: [{
                                conditions: [{
                                    [d8]: qY,
                                    [c8]: [{
                                        [d8]: le1,
                                        [c8]: [LqA, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://sts.{Region}.amazonaws.com",
                                    properties: rK,
                                    headers: rK
                                },
                                [E4]: JZ
                            }, {
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: rK,
                                    headers: rK
                                },
                                [E4]: JZ
                            }],
                            [E4]: fN
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            [E4]: ri
                        }],
                        [E4]: fN
                    }, {
                        conditions: KqA,
                        rules: [{
                            conditions: [JqA],
                            rules: [{
                                endpoint: {
                                    url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: rK,
                                    headers: rK
                                },
                                [E4]: JZ
                            }],
                            [E4]: fN
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            [E4]: ri
                        }],
                        [E4]: fN
                    }, YqA, {
                        endpoint: {
                            url: DqA,
                            properties: rK,
                            headers: rK
                        },
                        [E4]: JZ
                    }],
                    [E4]: fN
                }],
                [E4]: fN
            }, {
                error: "Invalid Configuration: Missing Region",
                [E4]: ri
            }]
        };
    MqA.ruleSet = J$Q
});