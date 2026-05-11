// web/src/Routes.tsx
import { Router, Route } from '@redwoodjs/router'

import MainLayout from 'src/layouts/MainLayout'

const Routes = () => {
  return (
    <Router>
      <Route path="/" page={HomePage} name="home" wrap={MainLayout} />
      <Route path="/donate" page={DonatePage} name="donate" wrap={MainLayout} />
      <Route path="/about" page={AboutPage} name="about" wrap={MainLayout} />
      <Route notfound page={NotFoundPage} />
    </Router>
  )
}

export default Routes
