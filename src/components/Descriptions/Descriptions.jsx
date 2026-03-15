import styles from './Description.module.css'

function Description() {
    return (
        <div className={styles.descriptionModule}>
            <h1 className={styles.descriptionTitle}>Sip Happens Café</h1>
            <p>Please leave your feedback about our service by selecting one of the options below.
            </p>
        </div>
    )
}   
export default Description