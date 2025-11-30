# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2025_11_30_021854) do
  create_table "cliente_cadastros", force: :cascade do |t|
    t.string "cpf", limit: 11
    t.datetime "created_at", null: false
    t.string "gmail", limit: 40
    t.string "nome", limit: 50
    t.string "senha_hash"
    t.string "telefone", limit: 30
    t.datetime "updated_at", null: false
    t.index ["cpf"], name: "index_cliente_cadastros_on_cpf", unique: true
    t.index ["gmail"], name: "index_cliente_cadastros_on_gmail", unique: true
  end

  create_table "funcionario_barbearia", force: :cascade do |t|
    t.integer "barbearia_id", null: false
    t.datetime "created_at", null: false
    t.string "foto_do_barbeiro"
    t.string "nome_do_barbeiro"
    t.datetime "updated_at", null: false
    t.index ["barbearia_id"], name: "index_funcionario_barbearia_on_barbearia_id"
  end

  create_table "funcionario_barbearias", force: :cascade do |t|
    t.integer "barbearia_id", null: false
    t.datetime "created_at", null: false
    t.string "foto_funcionario", null: false
    t.string "nome_funcionario", null: false
    t.datetime "updated_at", null: false
    t.index ["barbearia_id"], name: "index_funcionario_barbearias_on_barbearia_id"
  end

  create_table "informacao_barbearia", force: :cascade do |t|
    t.string "comodidades_da_barbearia"
    t.datetime "created_at", null: false
    t.string "descricao_da_barbearia"
    t.string "endereco_da_barbearia"
    t.string "foto_de_perfil_barbearia"
    t.string "horario_de_abertura"
    t.string "horario_de_fechamento"
    t.string "nome_completo_gerente"
    t.string "nome_da_barbearia"
    t.float "preco_maximo"
    t.float "preco_minimo"
    t.string "telefone_da_barbearia"
    t.datetime "updated_at", null: false
    t.index ["foto_de_perfil_barbearia"], name: "index_informacao_barbearia_on_foto_de_perfil_barbearia", unique: true
  end

  create_table "produto_barbearias", force: :cascade do |t|
    t.integer "barbearia_id", null: false
    t.datetime "created_at", null: false
    t.string "descricao_produto", null: false
    t.string "nome_produto", null: false
    t.float "preco_produto", null: false
    t.datetime "updated_at", null: false
    t.index ["barbearia_id"], name: "index_produto_barbearias_on_barbearia_id"
  end

  create_table "proprietario_barbearia", force: :cascade do |t|
    t.string "anos_de_experiencia"
    t.string "cpf", limit: 11
    t.datetime "created_at", null: false
    t.string "especialidades"
    t.string "foto_certificado"
    t.string "gmail", limit: 40
    t.string "senha_hash"
    t.string "telefone", limit: 30
    t.datetime "updated_at", null: false
    t.index ["cpf"], name: "index_proprietario_barbearia_on_cpf", unique: true
    t.index ["foto_certificado"], name: "index_proprietario_barbearia_on_foto_certificado", unique: true
    t.index ["gmail"], name: "index_proprietario_barbearia_on_gmail", unique: true
  end

  create_table "servico_barbearia", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
  end

  create_table "servico_barbearias", force: :cascade do |t|
    t.integer "barbearia_id", null: false
    t.datetime "created_at", null: false
    t.string "descricao_servico", null: false
    t.string "nome_servico", null: false
    t.float "preco_servico", null: false
    t.datetime "updated_at", null: false
    t.index ["barbearia_id"], name: "index_servico_barbearias_on_barbearia_id"
  end

  add_foreign_key "funcionario_barbearia", "barbearia"
  add_foreign_key "funcionario_barbearias", "informacao_barbearia", column: "barbearia_id"
  add_foreign_key "produto_barbearias", "informacao_barbearia", column: "barbearia_id"
  add_foreign_key "servico_barbearias", "informacao_barbearia", column: "barbearia_id"
end
