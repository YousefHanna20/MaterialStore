import {createTheme} from "@mui/material/styles"

const lightPalette = {
  mode:'light',
  primary:{
    main:'#00796B',
  },
  secondary:{
    main:'#D32F2F',
  },
  background:{
    default:'#f5f1f1',
    paper:"#F7F7F7",
  },
  text:{
    primary:'#171010',

  }
  
}

const darkPalette ={
    mode:'dark',
  primary:{
    main:'#00796B',
  },
  secondary:{
    main:'#D32F2F',
  },
  background:{
    default:'#171010',
    paper: '##211818.',
  },
  text:{
    primary:'#f7f7f7',

  }
}


const theme = createTheme({
  palette:{
    primary:{
        main: '#00796B',
        contrastText:'#f7f7f7',
    },
  },
})


export const getTheme = (mode , direction)=>{
    return createTheme({
        direction: direction,
        palette: mode=== 'light'? lightPalette:darkPalette,
        typography:{
            button:{
                textTransform: 'capitalize'
            },
            fontFamily: direction === 'rtl' ? 'Cairo': 'Roboto'
        },
        shape:{
            borderRadius: 12,
        },
        components:{
            MuiTextField:{
                defaultProps:{
                    fullWidth:true,
                    margin: 'normal',
                }
            }
        }
    });
}

export default theme;