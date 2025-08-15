import { Navbar } from '../../../modules/categories/components/navbar'
import { Footer } from '../../../modules/categories/components/footer';
import { getQueryClient, trpc } from '@/trpc/server';


interface Props{
    children: React.ReactNode;
}

const Layout = async ({children}: Props) => {

  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(
    trpc.categories.getMany.queryOptions(),
  ); 

  return (
    <div className='flex flex-col min-h-screen'>
        <Navbar/>
        <div className='flex-1'>
          {children}
        </div> 
        <Footer />
    </div>
  )
}

export default Layout