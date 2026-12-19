import infoStyles from './Info.module.scss';
import cartStyles from '../Cart/Cart.module.scss';

export const Info = ({ title, description, imageUrl, type = 'DEFAULT', onBack }) => {
  return (
    <div className={infoStyles.infoWrap}>
      <div className={infoStyles.info}>
        <img className={infoStyles.infoImage} width="120px" src={imageUrl} alt="" />

        <h2
          className={`${infoStyles.infoTitleDefault} ${
            type === 'COMPLETE_ORDER' && infoStyles.infoTitleGreen
          }`}
        >
          {title}
        </h2>

        <p className={infoStyles.infoDescription}>{description}</p>

        <button
          type="button"
          onClick={onBack}
          className={`${cartStyles.button} ${cartStyles.backButton}`}
        >
          <img src="img/arrow.svg" alt="" className={cartStyles.backArrow} />
          Вернуться назад
        </button>
      </div>
    </div>
  );
};
