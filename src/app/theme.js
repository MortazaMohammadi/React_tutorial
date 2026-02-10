import { createTheme } from "@mui/material/styles";
export const theme = createTheme(
{
    palette:{
        primary:{
            main:'#54b435',
        },
        background:{
            default:'#f5f5f5',
            paper:'#ffffff',
        },
        text:{
            primary:'#333333',
            secondary:'#666666',
            subsecondary:'#999999',
        },
    },
    shape:{
        borderRadius:8,
    },
    typography:{
        fontFamily:'Roboto, sans-serif',
        h5:{
            fontWeight:600,
        },
         body1:{
            fontSize:'1rem',
        },
        button:{
            textTransform:'none',fontWeight:500},
        },
    }

);