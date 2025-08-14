var r42 = E((a42) => {
    Object.defineProperty(a42, "__esModule", {
        value: !0
    });
    a42.ruleSet = void 0;
    var h42 = "required",
        w4 = "type",
        p8 = "fn",
        i8 = "argv",
        J_ = "ref",
        T42 = !1,
        K80 = !0,
        W_ = "booleanEquals",
        gY = "stringEquals",
        g42 = "sigv4",
        u42 = "sts",
        m42 = "us-east-1",
        EZ = "endpoint",
        P42 = "https://sts.{Region}.{PartitionResult#dnsSuffix}",
        RL = "tree",
        Dr = "error",
        H80 = "getAttr",
        S42 = {
            [h42]: !1,
            [w4]: "String"
        },
        C80 = {
            [h42]: !0,
            default: !1,
            [w4]: "Boolean"
        },
        d42 = {
            [J_]: "Endpoint"
        },
        j42 = {
            [p8]: "isSet",
            [i8]: [{
                [J_]: "Region"
            }]
        },
        uY = {
            [J_]: "Region"
        },
        y42 = {
            [p8]: "aws.partition",
            [i8]: [uY],
            assign: "PartitionResult"
        },
        c42 = {
            [J_]: "UseFIPS"
        },
        l42 = {
            [J_]: "UseDualStack"
        },
        rW = {
            url: "https://sts.amazonaws.com",
            properties: {
                authSchemes: [{
                    name: g42,
                    signingName: u42,
                    signingRegion: m42
                }]
            },
            headers: {}
        },
        $C = {},
        k42 = {
            conditions: [{
                [p8]: gY,
                [i8]: [uY, "aws-global"]
            }],
            [EZ]: rW,
            [w4]: EZ
        },
        p42 = {
            [p8]: W_,
            [i8]: [c42, !0]
        },
        i42 = {
            [p8]: W_,
            [i8]: [l42, !0]
        },
        _42 = {
            [p8]: H80,
            [i8]: [{
                [J_]: "PartitionResult"
            }, "supportsFIPS"]
        },
        n42 = {
            [J_]: "PartitionResult"
        },
        x42 = {
            [p8]: W_,
            [i8]: [!0, {
                [p8]: H80,
                [i8]: [n42, "supportsDualStack"]
            }]
        },
        v42 = [{
            [p8]: "isSet",
            [i8]: [d42]
        }],
        b42 = [p42],
        f42 = [i42],
        UH4 = {
            version: "1.0",
            parameters: {
                Region: S42,
                UseDualStack: C80,
                UseFIPS: C80,
                Endpoint: S42,
                UseGlobalEndpoint: C80
            },
            rules: [{
                conditions: [{
                    [p8]: W_,
                    [i8]: [{
                        [J_]: "UseGlobalEndpoint"
                    }, K80]
                }, {
                    [p8]: "not",
                    [i8]: v42
                }, j42, y42, {
                    [p8]: W_,
                    [i8]: [c42, T42]
                }, {
                    [p8]: W_,
                    [i8]: [l42, T42]
                }],
                rules: [{
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "ap-northeast-1"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "ap-south-1"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "ap-southeast-1"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "ap-southeast-2"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, k42, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "ca-central-1"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "eu-central-1"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "eu-north-1"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "eu-west-1"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "eu-west-2"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "eu-west-3"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "sa-east-1"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, m42]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "us-east-2"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "us-west-1"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    conditions: [{
                        [p8]: gY,
                        [i8]: [uY, "us-west-2"]
                    }],
                    endpoint: rW,
                    [w4]: EZ
                }, {
                    endpoint: {
                        url: P42,
                        properties: {
                            authSchemes: [{
                                name: g42,
                                signingName: u42,
                                signingRegion: "{Region}"
                            }]
                        },
                        headers: $C
                    },
                    [w4]: EZ
                }],
                [w4]: RL
            }, {
                conditions: v42,
                rules: [{
                    conditions: b42,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    [w4]: Dr
                }, {
                    conditions: f42,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    [w4]: Dr
                }, {
                    endpoint: {
                        url: d42,
                        properties: $C,
                        headers: $C
                    },
                    [w4]: EZ
                }],
                [w4]: RL
            }, {
                conditions: [j42],
                rules: [{
                    conditions: [y42],
                    rules: [{
                        conditions: [p42, i42],
                        rules: [{
                            conditions: [{
                                [p8]: W_,
                                [i8]: [K80, _42]
                            }, x42],
                            rules: [{
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: $C,
                                    headers: $C
                                },
                                [w4]: EZ
                            }],
                            [w4]: RL
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            [w4]: Dr
                        }],
                        [w4]: RL
                    }, {
                        conditions: b42,
                        rules: [{
                            conditions: [{
                                [p8]: W_,
                                [i8]: [_42, K80]
                            }],
                            rules: [{
                                conditions: [{
                                    [p8]: gY,
                                    [i8]: [{
                                        [p8]: H80,
                                        [i8]: [n42, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://sts.{Region}.amazonaws.com",
                                    properties: $C,
                                    headers: $C
                                },
                                [w4]: EZ
                            }, {
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: $C,
                                    headers: $C
                                },
                                [w4]: EZ
                            }],
                            [w4]: RL
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            [w4]: Dr
                        }],
                        [w4]: RL
                    }, {
                        conditions: f42,
                        rules: [{
                            conditions: [x42],
                            rules: [{
                                endpoint: {
                                    url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: $C,
                                    headers: $C
                                },
                                [w4]: EZ
                            }],
                            [w4]: RL
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            [w4]: Dr
                        }],
                        [w4]: RL
                    }, k42, {
                        endpoint: {
                            url: P42,
                            properties: $C,
                            headers: $C
                        },
                        [w4]: EZ
                    }],
                    [w4]: RL
                }],
                [w4]: RL
            }, {
                error: "Invalid Configuration: Missing Region",
                [w4]: Dr
            }]
        };
    a42.ruleSet = UH4
});