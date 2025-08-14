var tnA = E((rY5, onA) => {
    function h84(A) {
        let Q = {
                className: "params",
                begin: /\(/,
                end: /\)/,
                contains: [{
                    begin: /[\w-]+ *=/,
                    returnBegin: !0,
                    relevance: 0,
                    contains: [{
                        className: "attr",
                        begin: /[\w-]+/
                    }]
                }],
                relevance: 0
            },
            Z = {
                className: "function",
                begin: /:[\w\-.]+/,
                relevance: 0
            },
            D = {
                className: "string",
                begin: /\B([\/.])[\w\-.\/=]+/
            },
            G = {
                className: "params",
                begin: /--[\w\-=\/]+/
            };
        return {
            name: "JBoss CLI",
            aliases: ["wildfly-cli"],
            keywords: {
                $pattern: "[a-z-]+",
                keyword: "alias batch cd clear command connect connection-factory connection-info data-source deploy deployment-info deployment-overlay echo echo-dmr help history if jdbc-driver-info jms-queue|20 jms-topic|20 ls patch pwd quit read-attribute read-operation reload rollout-plan run-batch set shutdown try unalias undeploy unset version xa-data-source",
                literal: "true false"
            },
            contains: [A.HASH_COMMENT_MODE, A.QUOTE_STRING_MODE, G, Z, D, Q]
        }
    }
    onA.exports = h84
});