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

    @media (max-width: 900px) {
        flex-direction: column;
    }
`;

const TIWork = () => {
    return (
        <Container>
            <StyledH2 className="display-4 text-center">AI Assistant Configuration Panel</StyledH2>
            <p className="lead text-center">Software Engineer at Texas Instruments</p>
            <br/>
            <BodyContainer>
                <div>
                <h4>Purpose</h4>
                <p><Link href="https://www.ti.com/tool/CCSTUDIO" target="_blank">Code Composer Studio</Link> (CCS) is an IDE used to build and test software for Texas Instruments microcontrollers and embedded processors. It integrates industry-standard AI agents and models to accelerate code development, system configuration, and debug.</p>
                <br/>
                <h4>Role and Ownership</h4>
                <p>I built a configuration panel that enables users to manage credentials, models, and MCP servers for different AI agents. The agent(s) is also automatically installed for the user on setup. The goal of this feature is to automate and simplify the agent setup process. Specifically, I've added configuration support for Claude and Codex. Not only does my work involve applying and managing settings for the user, it also involves injecting specific resources into the user's workspace such as instruction files (e.g. CLAUDE.md) and skills (SKILL.md) to provide AI with the context it needs to be effective.</p>
                <p>CCS is built with the Eclipse Theia framework. The technologies I used to build this feature are: TypeScript, Node.js, React, HTML, and CSS.</p>
                </div>
                <ImageContainer>
                    <img src={require('../assets/img/ccs-ai-configuration.png')} width="360"/>
                </ImageContainer>
            </BodyContainer>
            <br/>
        </Container>
    )
}

export default TIWork;
