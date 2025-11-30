Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check


  #Rotas get area de autentiçacao
  get "/login", to: "autenticacao#login"
  get "/reset/password", to: "autenticacao#recuperar_senha"

  #Rotas get area de pages
  get "/", to: "pages#index_principal"
  get "/home", to: "pages#index_home"
  get "/terms", to: "pages#termos"

  #Rotas get area de cadastro
  get "/register", to: "cadastro#index_cadastrar"
  get "/register/client", to: "cadastro#cadastrar_cliente"
  get "/register/barber", to: "cadastro#cadastrar_barbeiro"
  get "/register/barbershop", to: "cadastro#cadastrar_barbearia"

  #Rotas get area do gerente
  get "/register/manager", to: "gerente#cadastrar_gerente"
  get "/dashboard/manager", to: "gerente#dashboard_gerente"
  get "/home/manager", to: "gerente#index_gerente"


end
