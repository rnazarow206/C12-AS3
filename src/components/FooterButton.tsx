import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';


type FooterButtonProps = {
  children?: ReactNode;
  title?: string;
}

function FooterButton({children, title}: FooterButtonProps) {
  return (
    <Link to={'#'} className='bg-gray-500/45 w-full py-4 px-5 rounded-lg flex gap-4'>
        <div>
            {children}
        </div>
        <div className='flex flex-col gap-0.5'>
            <div className='text-[10px]'>Ýuklemek</div>
            <div className='text-sm'>{title}</div>
        </div>
    </Link>
  )
}

export default FooterButton