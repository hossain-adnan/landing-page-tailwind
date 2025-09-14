import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';

export default function Footer() {
    return (
        <footer className="py-20 grid place-items-center">
            <a className="flex items-center gap-4 bg-blue-50 rounded-full p-1 pr-4 border border-solid border-transparent hover:border-blue-400 duration-200" target='_blank' href='https://www.linkedin.com/in/jamezmcarthur/'>
                <img className="max-w-[40px] rounded-full"
                    src='https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png'
                    alt='pfp' />
                <p>LinkedIn</p>
                <FontAwesomeIcon icon={faLinkedin} />
            </a>
        </footer>
    )
}