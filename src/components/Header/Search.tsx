import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CiSearch } from "react-icons/ci";
import { useNavigate } from "react-router-dom";

function Search() {
  const [keyword,setKeyword] = useState<string>("")
  const navigate = useNavigate()
  const { t } = useTranslation()

  return (
    <div className='flex px-5 py-1 w-150 bg-white rounded-xl'>
        <input
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e)=> e.key == 'Enter' && navigate('search?keydown='+keyword)}
          type="text"
          placeholder={t('search')}
          className="w-full outline-none m-1 text-gray-600 placeholder:text-gray-400"/>
        <div className="items-center my-1"><CiSearch size={'25px'} /></div>
    </div>
  )
}

export default Search