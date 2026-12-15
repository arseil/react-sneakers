import infoStyles from './Info.module.scss';
import cartStyles from '../Cart/Cart.module.scss';
import { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';

export const Info = ({ title, description, imageUrl, type = 'DEFAULT' }) => {
  const { onCartClose } = useContext(AppContext);
  return (
    <div className={infoStyles.infoWrap}>
      <div className={infoStyles.info}>
        <img className={infoStyles.infoImage} width="120px" src={imageUrl} alt="Empty" />

        <h2
          className={`${infoStyles.infoTitle} ${type === 'COMPLITE_ORDER' && infoStyles.infoTitleGreen}`}
        >
          {title}
        </h2>

        <p className={infoStyles.infoDescription}>{description}</p>

        <button onClick={onCartClose} className={`${cartStyles.button} ${cartStyles.backButton}`}>
          <img src="img/arrow.svg" alt="Arrow" className={cartStyles.backArrow} />
          Вернуться назад
        </button>
      </div>
    </div>
  );
};
