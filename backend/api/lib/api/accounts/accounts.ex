defmodule Api.Accounts do
  import Ecto.Query, warn: false

  alias Api.Repo
  alias Api.Accounts.User

  def register_user(attrs) do
    %User{}
    |> User.registration_changeset(attrs)
    |> Repo.insert()
  end

  def get_user_by_email(email) do
    Repo.get_by(User, email: email)
  end
end
