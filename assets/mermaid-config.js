// Shared light Mermaid theme. Load right after the mermaid script, then:
//   mermaid.initialize(siteMermaid);
// or, to tweak:  mermaid.initialize(Object.assign({}, siteMermaid, { flowchart: { curve: 'basis' } }));
// For node styles inside diagrams use light tints with dark text, e.g.
//   style A fill:#E6F2FF,stroke:#007AFF,color:#1C1C1E
// Tints: blue #E6F2FF/#007AFF  green #E8F8EC/#34C759  orange #FFF3E0/#FF9500  purple #F5EAFB/#AF52DE
//        teal #E5F5F8/#30B0C7  red #FFEBEA/#FF3B30  indigo #EEEEFC/#5856D6  grey #F2F2F7/#AEAEB2
window.siteMermaid = {
    startOnLoad: true,
    theme: 'base',
    themeVariables: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: '14px',
        background: '#FFFFFF',
        primaryColor: '#F2F2F7',
        primaryTextColor: '#1C1C1E',
        primaryBorderColor: '#AEAEB2',
        secondaryColor: '#E6F2FF',
        secondaryTextColor: '#1C1C1E',
        secondaryBorderColor: '#007AFF',
        tertiaryColor: '#FFFFFF',
        tertiaryTextColor: '#1C1C1E',
        tertiaryBorderColor: '#E5E5EA',
        lineColor: '#8E8E93',
        textColor: '#1C1C1E',
        mainBkg: '#F2F2F7',
        nodeBorder: '#AEAEB2',
        nodeTextColor: '#1C1C1E',
        clusterBkg: '#FAFAFC',
        clusterBorder: '#E5E5EA',
        edgeLabelBackground: '#FFFFFF',
        noteBkgColor: '#FFF8E1',
        noteBorderColor: '#FFCC00',
        actorBkg: '#F2F2F7',
        actorBorder: '#AEAEB2',
        actorTextColor: '#1C1C1E',
        signalColor: '#3A3A3C',
        signalTextColor: '#1C1C1E',
        labelBoxBkgColor: '#F2F2F7',
        labelBoxBorderColor: '#AEAEB2'
    }
};
