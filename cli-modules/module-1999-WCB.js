var WCB = E((ICB) => {
    Object.defineProperty(ICB, "__esModule", {
        value: !0
    });
    ICB.ruleSet = void 0;
    var DCB = "required",
        bM = "fn",
        fM = "argv",
        Z11 = "ref",
        aKB = !0,
        sKB = "isSet",
        RD1 = "booleanEquals",
        Q11 = "error",
        MD1 = "endpoint",
        XX = "tree",
        lE0 = "PartitionResult",
        rKB = {
            [DCB]: !1,
            type: "String"
        },
        oKB = {
            [DCB]: !0,
            default: !1,
            type: "Boolean"
        },
        tKB = {
            [Z11]: "Endpoint"
        },
        GCB = {
            [bM]: RD1,
            [fM]: [{
                [Z11]: "UseFIPS"
            }, !0]
        },
        FCB = {
            [bM]: RD1,
            [fM]: [{
                [Z11]: "UseDualStack"
            }, !0]
        },
        vM = {},
        eKB = {
            [bM]: "getAttr",
            [fM]: [{
                [Z11]: lE0
            }, "supportsFIPS"]
        },
        ACB = {
            [bM]: RD1,
            [fM]: [!0, {
                [bM]: "getAttr",
                [fM]: [{
                    [Z11]: lE0
                }, "supportsDualStack"]
            }]
        },
        BCB = [GCB],
        QCB = [FCB],
        ZCB = [{
            [Z11]: "Region"
        }],
        on6 = {
            version: "1.0",
            parameters: {
                Region: rKB,
                UseDualStack: oKB,
                UseFIPS: oKB,
                Endpoint: rKB
            },
            rules: [{
                conditions: [{
                    [bM]: sKB,
                    [fM]: [tKB]
                }],
                rules: [{
                    conditions: BCB,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: Q11
                }, {
                    rules: [{
                        conditions: QCB,
                        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                        type: Q11
                    }, {
                        endpoint: {
                            url: tKB,
                            properties: vM,
                            headers: vM
                        },
                        type: MD1
                    }],
                    type: XX
                }],
                type: XX
            }, {
                rules: [{
                    conditions: [{
                        [bM]: sKB,
                        [fM]: ZCB
                    }],
                    rules: [{
                        conditions: [{
                            [bM]: "aws.partition",
                            [fM]: ZCB,
                            assign: lE0
                        }],
                        rules: [{
                            conditions: [GCB, FCB],
                            rules: [{
                                conditions: [{
                                    [bM]: RD1,
                                    [fM]: [aKB, eKB]
                                }, ACB],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock-runtime-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                            properties: vM,
                                            headers: vM
                                        },
                                        type: MD1
                                    }],
                                    type: XX
                                }],
                                type: XX
                            }, {
                                error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                                type: Q11
                            }],
                            type: XX
                        }, {
                            conditions: BCB,
                            rules: [{
                                conditions: [{
                                    [bM]: RD1,
                                    [fM]: [eKB, aKB]
                                }],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock-runtime-fips.{Region}.{PartitionResult#dnsSuffix}",
                                            properties: vM,
                                            headers: vM
                                        },
                                        type: MD1
                                    }],
                                    type: XX
                                }],
                                type: XX
                            }, {
                                error: "FIPS is enabled but this partition does not support FIPS",
                                type: Q11
                            }],
                            type: XX
                        }, {
                            conditions: QCB,
                            rules: [{
                                conditions: [ACB],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock-runtime.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                            properties: vM,
                                            headers: vM
                                        },
                                        type: MD1
                                    }],
                                    type: XX
                                }],
                                type: XX
                            }, {
                                error: "DualStack is enabled but this partition does not support DualStack",
                                type: Q11
                            }],
                            type: XX
                        }, {
                            rules: [{
                                endpoint: {
                                    url: "https://bedrock-runtime.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: vM,
                                    headers: vM
                                },
                                type: MD1
                            }],
                            type: XX
                        }],
                        type: XX
                    }],
                    type: XX
                }, {
                    error: "Invalid Configuration: Missing Region",
                    type: Q11
                }],
                type: XX
            }]
        };
    ICB.ruleSet = on6
});