import { CircularProgress } from '@mui/material';

type Props = {
  size?: number,
  position?: string
} & typeof defaultProps;

const defaultProps = {
  size: 50,
  position: 'fixed'
}

const PageCircularLoading = (props: Props) => {
  return <>
    <CircularProgress
      size={ props.size }
      sx={{
        position: props.position,
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 2
      }}
    />
  </>
}

PageCircularLoading.defaultProps = defaultProps;

export default PageCircularLoading;
