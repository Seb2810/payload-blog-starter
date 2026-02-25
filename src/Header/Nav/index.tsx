'use client'

import React, { useEffect } from 'react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { SearchIcon } from 'lucide-react'
import { Logo } from '@/components/Logo/Logo'
//import { useUser } from '@/collections/Users/hooks/useUser'
import { useAuth } from '@/myproviders'
import { useLogout } from '../hooks/logout'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {

  const navItems = data?.navItems || []

const [isOpen, setIsOpen] = React.useState(false)

  const [openDropdown, setOpenDropdown] = React.useState(false)

  const [loggedOut, setLoggedOut] = React.useState(false)

  console.log('openDropdown ' , openDropdown)

 // sans hook utilitaire
//const { user, setUser } = useContext(UserContext)

//Avec le hook utilitaire simplification de l'accès
 const { user, loading, setUser } = useAuth()

 console.log('user' , user)

 const logout = useLogout()

 const handleLogout = async () => {
    await fetch('/api/users/logout', { method: 'POST'  ,   credentials: 'include'})
   // window.location.reload()
    setUser(null) // ✅ plus besoin de reload la page
      setLoggedOut(true)
  }
/*
useEffect(() => {
  if (loggedOut) return // ⬅️ ne recharge pas /me si on s’est déconnecté
  setUser(null) // ✅ plus besoin de reload la page
      setLoggedOut(true)
}, [loggedOut, setUser])
*/

  return (


<nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-lg w-full">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  ">
      <div className="flex justify-between h-16 items-center">
        {/* <!-- Logo -->*/}
        <div className="flex-shrink-0 text-white text-2xl font-bold ">
        <Link href="/">
          <Logo loading="eager" priority="high" className="invert dark:invert-0 text-white" />
        </Link>
        </div>

        {/* <!-- Desktop Menu -->*/}
        <div className="hidden md:flex space-x-6 text-white font-medium relative">
               <button onClick={() => setOpenDropdown(!openDropdown)} className="text-white mb-2 flex items-center hover:no-underline hover:text-yellow-300 transition">
                                   Pages
           <svg className="ml-1 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
         </svg>
            </button>
 {openDropdown &&(

                <div className="absolute left-0 top-10 mt-2 w-[717px] bg-white border border-gray-200 rounded-lg shadow-lg z-50 transform -translate-x-1/2">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Pages
                    </h3>
 <ul className="space-y-3">

 {navItems.map(({ link }, i) => {
        return  <li key={i} ><CMSLink key={i} {...link} appearance="link" className="text-gray-600 hover:text-indigo-600"/></li>
      })}

</ul>

                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                     Auteur
                    </h3>
                    <div className="bg-gray-100 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-900">New Release</h4>
                      <p className="text-sm text-gray-600 mb-2">
                        Check out our latest posts offering with advanced
                        features.
                      </p>
                      <a
                        href="#"
                        className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                      >
                        Learn more →
                      </a>
                    </div>
                  </div>
                </div>
              </div>


 )}

  <Link href="/posts" className="text-white mb-2 hover:no-underline hover:text-yellow-300 transition">Posts</Link>

           {/*   {navItems.map(({ link }, i) => {
        return <CMSLink key={i} {...link} appearance="link" className="text-white hover:no-underline hover:text-yellow-300 transition" />
      })}
  <Link href="/posts" className="text-white mb-2 hover:no-underline hover:text-yellow-300 transition">Posts</Link>
*/}
        </div>

         {/* <!-- Desktop Button -->*/}
      <div className="hidden md:block bg-white text-indigo-700 px-4 py-2 rounded-xl hover:bg-yellow-300 transition-all font-semibold">
  <Link href="/search" className="flex items-center gap-2">
    <SearchIcon className="w-5 h-5 text-primary" />
    <span>Search</span>
  </Link>
</div>

 {!loading && (
        <div className="hidden md:block flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm">Connecté : {user.email}</span>
                    <Link
                href="/profil"
                className="bg-blue-600 px-3 py-1 mr-3 rounded hover:bg-blue-700"
              >
                Profil
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="bg-blue-600 px-3 py-1 mr-3 rounded hover:bg-blue-700"
              >
                Connexion
              </Link>
              <Link
                href="/register"
                className="bg-green-600 px-3 py-1 rounded hover:bg-green-700"
              >
                Inscription
              </Link>
            </>
          )}
        </div>
      )}

        {/*<!-- Mobile Menu Button -->*/}
        <div className="md:hidden">
          <button  onClick={() => setIsOpen(!isOpen)} id="menu-toggle" className="text-white focus:outline-none text-2xl">
            ☰
          </button>
        </div>
      </div>
    </div>

    {/* <!-- Mobile Menu -->*/}
    {isOpen && (
       <div className={`mobile-menu relative  md:hidden px-4 pb-4 space-y-2 text-white font-medium ${isOpen ? 'block' : 'hidden'}`}>


            {navItems.map(({ link }, i) => {
        return <CMSLink key={i} {...link} appearance="link" className="block text-white hover:text-yellow-300 transition" />
      })}
        <Link href="/posts" className="block text-white hover:text-yellow-300 transition">Posts</Link>
      <div className=" md:block bg-white text-indigo-700 px-4 py-2 rounded-xl hover:bg-yellow-300 transition-all font-semibold">
       <Link href="/search"  className="flex items-center gap-2">
        <span className="sr-only">Search</span>
            <SearchIcon className="w-5 h-5 text-primary" />
      </Link>
</div>

 {!loading && (
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm">Connecté : {user.email}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
              >
                Connexion
              </Link>
              <Link
                href="/register"
                className="bg-green-600 px-3 py-1 rounded hover:bg-green-700"
              >
                Inscription
              </Link>
            </>
          )}
        </div>
      )}

    </div>
       )}
  </nav>


  )
}

  {/* <nav classNameNameNameNameName="flex gap-3 items-center">
      {navItems.map(({ link }, i) => {
        return <CMSLink key={i} {...link} appearance="link" />
      })}
      <Link href="/search">
        <span classNameNameNameNameName="sr-only">Search</span>
        <SearchIcon className="w-5 text-primary" />
      </Link>
    </nav>*/}
