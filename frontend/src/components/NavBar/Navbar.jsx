import { StyledTypography,StyledAppBar, StyledToolbar} from "./NavbarStyled";

export default function NavBar() {

    return (
        <StyledAppBar position='fixed'color='common'>
            <StyledToolbar color='white'>
                <StyledTypography variant="h6" >
                    Sales Chatbot
                </StyledTypography>
            </StyledToolbar>
        </StyledAppBar>
    )
}
