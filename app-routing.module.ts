const routes = [
  {
    path: 'productos',
    component: ProductosComponent,
    canActivate: [AuthGuard]
  }
];