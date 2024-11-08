import styles from "./VacancyDetails.module.scss";

const VacancyDetails = ({ vacancy }) => {
  if (!vacancy) return null;

  return (
    <section className={styles.vacancyDetails}>
      <div className={styles.vacancyTitle}>
        <h2>{vacancy.title}</h2>
        <div className={styles.location_container}>
          <img src="/images/vacancy/location.svg" alt="Location" />
          <p className={styles.location}>{vacancy.location}</p>
        </div>
        <div className={styles.experience_container}>
          <img src="/images/vacancy/experience.svg" alt="Experience" />
          <p className={styles.experience}>{vacancy.experience}</p>
        </div>
        <p className={styles.time}>Опубликовано вчера в 19:00</p>
        <div className={styles.like_button_container}>
          <button className={styles.respond_button}>Откликнуться</button>
          <button className={styles.like_button}>
            <img src="/images/vacancy/heartLike.svg" alt="Like" />
          </button>
        </div>
      </div>
      <hr className={styles.linie} />
      <p className={styles.main_text}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda ad{" "}
        <br />
        <br />
        totam necessitatibus in nostrum impedit obcaecati maiores atque incidunt
        aperiam dolorem ex accusantium praesentium, iste illum deleniti quas
        labore quidem adipisci non. Inventore quis vitae qui, temporibus ullam
        eos commodi consequuntur laudantium, debitis, numquam esse voluptatum
        quidem animi quam deserunt!
      </p>

      <div className={styles.schedule_block}>
        <div className={styles.section_header}>
          <h3>График и формат</h3>
        </div>

        <div className={styles.schedule_content}>
          <div className={styles.schedule_item}>
            <p className={styles.label}>График</p>
            <p className={styles.value}>Удалённая работа</p>
          </div>
          <div className={styles.schedule_item}>
            <p className={styles.label}>Формат</p>
            <p className={styles.value}>Полная занятость</p>
          </div>
        </div>
      </div>
      <ul className={styles.ul_list}>
        <li>Аналитический склад ума.</li>
        <li>Опыт работы с SQL, Hadoop, Confluence и др.</li>
      </ul>
      <div className={styles.section_header}>
        <h3>Обязанности</h3>
      </div>

      <ul className={styles.ul_list}>
        <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
        <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
        <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
        <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
        <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
        <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
        <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
      </ul>
      <div className={styles.section_header}>
        <h3>Условия</h3>
      </div>

      <ul className={styles.ul_list}>
        <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
        <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
        <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
        <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
        <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
      </ul>
    </section>
  );
};

export default VacancyDetails;
