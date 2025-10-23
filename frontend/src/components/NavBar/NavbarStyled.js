import { styled } from '@mui/material/styles';
import {AppBar,Toolbar, Typography} from '@mui/material'

export const StyledTypography = styled(Typography)({
    fontFamily: 'Roboto, sans-serif', 
    fontWeight: 'bold', 
  });

export const StyledAppBar = styled(AppBar)({
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    position: 'sticky' 
 });

export const StyledToolbar = styled(Toolbar)({
    display: 'flex',
    justifyContent: 'space-between',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', 
  });





