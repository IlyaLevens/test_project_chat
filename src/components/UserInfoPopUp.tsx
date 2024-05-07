import * as React from 'react';
import { Unstable_Popup as BasePopup } from '@mui/base/Unstable_Popup';
import { styled } from '@mui/system';
import styles from '../styles/components/UserInfoPopUp.module.scss'
import { useDispatch, useSelector } from 'react-redux';
import { SetCurrentChat } from '../redux/Slices/ChatSlice';
import Chat from '../components/Chat/index';

export default function SimplePopup(props: any) {
  const [anchor, setAnchor] = React.useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchor(anchor ? null : event.currentTarget);
  };
  //redux
  var chatid = useSelector<any, string>(state => state.ChatSlice.CurrentChat);
  const dispatch = useDispatch();
  
  const ChangeCurrentChat = () => {
    dispatch(SetCurrentChat(props.chatid));
    window.location.reload();
    }

  const open = Boolean(anchor);
  const id = open ? 'simple-popper' : undefined;

  return (
    <div>
      <Button aria-describedby={id} type="button" onClick={handleClick}>
        {props.name}
      </Button>
      <BasePopup id={id} open={open} anchor={anchor} placement='right-start'>
      <article className={styles.profile}>
	      <div className={styles.profile_image}>
		      <img src=""/>
	      </div>
	      <h2 className={styles.profile_username}>{props.name}</h2>
	      <small className={styles.profile_user_handle}>Sta5tus</small>
	      <div className={styles.profile_actions}>
		      <button className={styles.btn_primary}>Profile</button>
		      <button className={styles.btn_primary} onClick={() => ChangeCurrentChat()}>Message</button>
	      </div>
      </article>
      </BasePopup>
    </div>
  );
}

const grey = {
  50: '#F3F6F9',
  100: '#E5EAF2',
  200: '#DAE2ED',
  300: '#C7D0DD',
  400: '#B0B8C4',
  500: '#9DA8B7',
  600: '#6B7A90',
  700: '#434D5B',
  800: '#303740',
  900: '#1C2025',
};

const blue = {
  200: '#99CCFF',
  300: '#66B2FF',
  400: '#3399FF',
  500: '#007FFF',
  600: '#0072E5',
  700: '#0066CC',
};

const Button = styled('button')(
  ({ theme }) => `
  font-family: 'IBM Plex Sans', sans-serif;
  font-weight: 600;
  font-size: 0.875rem;
  line-height: 1.5;
  background-color: ${blue[500]};
  padding: 8px 16px;
  border-radius: 8px;
  color: white;
  transition: all 150ms ease;
  cursor: pointer;
  border: 1px solid ${blue[500]};
  box-shadow: 0 2px 1px ${
    theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.5)' : 'rgba(45, 45, 60, 0.2)'
  }, inset 0 1.5px 1px ${blue[400]}, inset 0 -2px 1px ${blue[600]};

  &:hover {
    background-color: ${blue[600]};
  }

  &:active {
    background-color: ${blue[700]};
    box-shadow: none;
  }

  &:focus-visible {
    box-shadow: 0 0 0 4px ${theme.palette.mode === 'dark' ? blue[300] : blue[200]};
    outline: none;
  }

  &.disabled {
    opacity: 0.4;
    cursor: not-allowed;
    box-shadow: none;
    &:hover {
      background-color: ${blue[500]};
    }
  }
`,
);