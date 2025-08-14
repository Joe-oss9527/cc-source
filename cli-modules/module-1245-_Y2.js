var _Y2 = E((yY2) => {
    Object.defineProperty(yY2, "__esModule", {
        value: !0
    });
    yY2.ruleSet = void 0;
    var qY2 = "required",
        q4 = "type",
        s8 = "fn",
        r8 = "argv",
        q_ = "ref",
        JY2 = !1,
        V70 = !0,
        $_ = "booleanEquals",
        pY = "stringEquals",
        NY2 = "sigv4",
        LY2 = "sts",
        MY2 = "us-east-1",
        $Z = "endpoint",
        XY2 = "https://sts.{Region}.{PartitionResult#dnsSuffix}",
        _L = "tree",
        ur = "error",
        C70 = "getAttr",
        VY2 = {
            [qY2]: !1,
            [q4]: "String"
        },
        K70 = {
            [qY2]: !0,
            default: !1,
            [q4]: "Boolean"
        },
        RY2 = {
            [q_]: "Endpoint"
        },
        KY2 = {
            [s8]: "isSet",
            [r8]: [{
                [q_]: "Region"
            }]
        },
        iY = {
            [q_]: "Region"
        },
        CY2 = {
            [s8]: "aws.partition",
            [r8]: [iY],
            assign: "PartitionResult"
        },
        OY2 = {
            [q_]: "UseFIPS"
        },
        TY2 = {
            [q_]: "UseDualStack"
        },
        tW = {
            url: "https://sts.amazonaws.com",
            properties: {
                authSchemes: [{
                    name: NY2,
                    signingName: LY2,
                    signingRegion: MY2
                }]
            },
            headers: {}
        },
        MC = {},
        HY2 = {
            conditions: [{
                [s8]: pY,
                [r8]: [iY, "aws-global"]
            }],
            [$Z]: tW,
            [q4]: $Z
        },
        PY2 = {
            [s8]: $_,
            [r8]: [OY2, !0]
        },
        SY2 = {
            [s8]: $_,
            [r8]: [TY2, !0]
        },
        zY2 = {
            [s8]: C70,
            [r8]: [{
                [q_]: "PartitionResult"
            }, "supportsFIPS"]
        },
        jY2 = {
            [q_]: "PartitionResult"
        },
        EY2 = {
            [s8]: $_,
            [r8]: [!0, {
                [s8]: C70,
                [r8]: [jY2, "supportsDualStack"]
            }]
        },
        UY2 = [{
            [s8]: "isSet",
            [r8]: [RY2]
        }],
        wY2 = [PY2],
        $Y2 = [SY2],
        pP4 = {
            version: "1.0",
            parameters: {
                Region: VY2,
                UseDualStack: K70,
                UseFIPS: K70,
                Endpoint: VY2,
                UseGlobalEndpoint: K70
            },
            rules: [{
                conditions: [{
                    [s8]: $_,
                    [r8]: [{
                        [q_]: "UseGlobalEndpoint"
                    }, V70]
                }, {
                    [s8]: "not",
                    [r8]: UY2
                }, KY2, CY2, {
                    [s8]: $_,
                    [r8]: [OY2, JY2]
                }, {
                    [s8]: $_,
                    [r8]: [TY2, JY2]
                }],
                rules: [{
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "ap-northeast-1"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "ap-south-1"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "ap-southeast-1"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "ap-southeast-2"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, HY2, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "ca-central-1"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "eu-central-1"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "eu-north-1"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "eu-west-1"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "eu-west-2"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "eu-west-3"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "sa-east-1"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, MY2]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "us-east-2"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "us-west-1"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    conditions: [{
                        [s8]: pY,
                        [r8]: [iY, "us-west-2"]
                    }],
                    endpoint: tW,
                    [q4]: $Z
                }, {
                    endpoint: {
                        url: XY2,
                        properties: {
                            authSchemes: [{
                                name: NY2,
                                signingName: LY2,
                                signingRegion: "{Region}"
                            }]
                        },
                        headers: MC
                    },
                    [q4]: $Z
                }],
                [q4]: _L
            }, {
                conditions: UY2,
                rules: [{
                    conditions: wY2,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    [q4]: ur
                }, {
                    conditions: $Y2,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    [q4]: ur
                }, {
                    endpoint: {
                        url: RY2,
                        properties: MC,
                        headers: MC
                    },
                    [q4]: $Z
                }],
                [q4]: _L
            }, {
                conditions: [KY2],
                rules: [{
                    conditions: [CY2],
                    rules: [{
                        conditions: [PY2, SY2],
                        rules: [{
                            conditions: [{
                                [s8]: $_,
                                [r8]: [V70, zY2]
                            }, EY2],
                            rules: [{
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: MC,
                                    headers: MC
                                },
                                [q4]: $Z
                            }],
                            [q4]: _L
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            [q4]: ur
                        }],
                        [q4]: _L
                    }, {
                        conditions: wY2,
                        rules: [{
                            conditions: [{
                                [s8]: $_,
                                [r8]: [zY2, V70]
                            }],
                            rules: [{
                                conditions: [{
                                    [s8]: pY,
                                    [r8]: [{
                                        [s8]: C70,
                                        [r8]: [jY2, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://sts.{Region}.amazonaws.com",
                                    properties: MC,
                                    headers: MC
                                },
                                [q4]: $Z
                            }, {
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: MC,
                                    headers: MC
                                },
                                [q4]: $Z
                            }],
                            [q4]: _L
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            [q4]: ur
                        }],
                        [q4]: _L
                    }, {
                        conditions: $Y2,
                        rules: [{
                            conditions: [EY2],
                            rules: [{
                                endpoint: {
                                    url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: MC,
                                    headers: MC
                                },
                                [q4]: $Z
                            }],
                            [q4]: _L
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            [q4]: ur
                        }],
                        [q4]: _L
                    }, HY2, {
                        endpoint: {
                            url: XY2,
                            properties: MC,
                            headers: MC
                        },
                        [q4]: $Z
                    }],
                    [q4]: _L
                }],
                [q4]: _L
            }, {
                error: "Invalid Configuration: Missing Region",
                [q4]: ur
            }]
        };
    yY2.ruleSet = pP4
});