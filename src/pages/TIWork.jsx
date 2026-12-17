import styled from 'styled-components'

const Container = styled.div`
    display: flex;
    flex-direction: column;
    padding: 120px 80px 60px;

    @media (max-width: 450px) {
        padding: 120px 48px 60px;
    }
`;

const Link = styled.a`
    text-decoration: none;
    color: #c00;

    &:hover {
        color: red;
    }
`;

const Caption = styled.p`
    text-align: center;
`;

const ImageContainer = styled.div`
    display: flex;
    gap: 60px;
    align-self: center;
    padding: 20px;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
`;

const StyledH2 = styled.div`
    padding-bottom: 36px;
`;

const BodyContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 28px;
`;

const TIWork = () => {
    return (
        <Container>
            <StyledH2 className="display-4 text-center">AI Agent Configurations View</StyledH2>
            <p className="lead text-center">Software Engineer at Texas Instruments</p>
            <br/>
            <BodyContainer>
                <div>
                    <h4>Purpose</h4>
                    <p><Link href="https://www.ti.com/tool/CCSTUDIO" target="_blank">Code Composer Studio</Link> (CCStudio) is an IDE used to build and test software for Texas Instruments microcontrollers and embedded processors. It integrates industry-standard AI agents and models to accelerate code development, system configuration, and debug. <Link href="https://www.ti.com/tool/CCSTUDIO-VSCODE" target="_blank">CCStudio for VS Code</Link> is an extension package that brings CCStudio's embedded development tools directly into Visual Studio Code. It also builds in AI-assisted workflows (via MCP servers, skills, and debug hooks) to automate configuration, builds, hardware checks, and migrations.</p>
                    <br/>
                    <h4>Role and Ownership</h4>
                    <p>I built a configuration view that enables users to configure credentials, models, and MCP servers for various AI agents including Claude Code, Codex and GitHub Copilot. It also gives visibility into MCP servers and skills that are discoverable by the agent(s). There is an initial step-by-step setup flow that gives the user an option to automatically install the agent(s). The goal of this feature is to automate and simplify the agent setup process, reducing friction for the user to get started with AI in our environment. Not only does my work involve applying and managing settings for the user, it also involves injecting specific resources into the user's workspace such as instruction files (e.g. CLAUDE.md) and skills (SKILL.md) to provide agents with the context it needs to be effective.</p>
                    <p>I designed, implemented, and tested this feature. CCStudio is built with the Eclipse Theia framework. The technologies I used to build this feature are: TypeScript, Node.js, React, HTML, and CSS.</p>
                </div>
                <div>
                    <Caption><b>Get started flow</b></Caption>
                    <ImageContainer>
                        <img src={require('../assets/img/ccs-ai-config-setup.png')} width="360"/>
                        <img src={require('../assets/img/ccs-ai-config-setup-2.png')} width="360"/>
                    </ImageContainer>
                </div>
                <div>
                    <Caption><b>Configuration tabs: General, MCP servers, skills, API configuration</b></Caption>
                    <ImageContainer>
                        <img src={require('../assets/img/ccs-ai-config-general.png')} width="360"/>
                        <img src={require('../assets/img/ccs-ai-config-mcp.png')} width="360"/>
                        <img src={require('../assets/img/ccs-ai-config-skills.png')} width="360"/>
                        <img src={require('../assets/img/ccs-ai-config-api.png')} width="360"/>
                    </ImageContainer>
                </div>
            </BodyContainer>

            <br/>
        </Container>
    )
}

export default TIWork;
