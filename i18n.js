(function () {
  "use strict";

  var rows = [
    ["Hasat Köprüsü — Anasayfa", "Hasat Köprüsü — Home", "Hasat Köprüsü — Startseite"],
    ["Hasat Köprüsü — Giriş", "Hasat Köprüsü — Sign in", "Hasat Köprüsü — Anmeldung"],
    ["Hasat Köprüsü — Hesap oluştur", "Hasat Köprüsü — Create account", "Hasat Köprüsü — Konto erstellen"],
    ["Hasat Köprüsü — Şifreyi sıfırla", "Hasat Köprüsü — Reset password", "Hasat Köprüsü — Passwort zurücksetzen"],
    ["Hasat Köprüsü — Tarladan sofraya, aracısız", "Hasat Köprüsü — From farm to table, directly", "Hasat Köprüsü — Vom Feld auf den Tisch, direkt"],
    ["Hasat Köprüsü: hasattan sonra tarlada kalan ürünleri doğrudan çiftçiden alın.", "Hasat Köprüsü: buy produce left in the fields after harvest directly from farmers.", "Hasat Köprüsü: Kaufen Sie nach der Ernte übrig gebliebene Produkte direkt von Landwirten."],
    ["Tarladan sofraya, aracısız", "From farm to table, directly", "Vom Feld auf den Tisch, direkt"],
    ["Tarladan sofraya uzanan bir köprü", "A bridge from farm to table", "Eine Brücke vom Feld auf den Tisch"],
    ["Nasıl çalışır?", "How it works", "So funktioniert es"],
    ["Neden Hasat Köprüsü?", "Why Hasat Köprüsü?", "Warum Hasat Köprüsü?"],
    ["Neler bulabilirsiniz?", "What can you find?", "Was können Sie finden?"],
    ["Çiftçi de alıcı da birkaç adımda başlar.", "Farmers and buyers can get started in just a few steps.", "Landwirte und Käufer können in wenigen Schritten loslegen."],
    ["Hesap oluşturun", "Create an account", "Konto erstellen"],
    ["Çiftçi rolünü seçin, adınızı ve çiftlik adınızı yazın.", "Choose the farmer role, then enter your name and farm name.", "Wählen Sie die Rolle „Landwirt“ und geben Sie Ihren Namen und den Namen Ihres Hofes ein."],
    ["Fotoğraf çekin, miktarı ve fiyatı yazın. Yapay zekâ fotoğrafı denetler ve miktarı tahmin eder.", "Add a photo, quantity, and price. The photo is checked and the quantity is estimated.", "Fügen Sie ein Foto, die Menge und den Preis hinzu. Das Foto wird geprüft und die Menge geschätzt."],
    ["Tarlaya gelinebilecek randevu saatlerini günlere göre açıp kapatın.", "Set the days and appointment times when visitors can come to your farm.", "Legen Sie die Tage und Termine fest, an denen Besucher Ihren Hof besuchen können."],
    ["Gelen siparişleri ve randevuları takip edin, kazancınızı görün.", "Track incoming orders and appointments and see your earnings.", "Behalten Sie Bestellungen und Termine im Blick und sehen Sie Ihre Einnahmen."],
    ["İstediğiniz miktarı seçin; ilan fotoğrafını “Sına” ile kendiniz de denetleyin.", "Choose the amount you want; you can also check listing photos with “Verify.”", "Wählen Sie die gewünschte Menge; mit „Prüfen“ können Sie Angebotsfotos selbst kontrollieren."],
    ["Teslim alın ya da toplayın", "Pick up or harvest", "Abholen oder selbst ernten"],
    ["Çiftçiden hazır kasa alın ya da randevu alıp tarlaya gidip kendiniz toplayın.", "Pick up a prepared crate from the farmer, or book a visit and harvest it yourself.", "Holen Sie eine vorbereitete Kiste beim Landwirt ab oder vereinbaren Sie einen Termin und ernten Sie selbst."],
    ["Yorum yapın", "Leave a review", "Bewerten"],
    ["Hasattan sonra tarlada kalan ya da şekli kusurlu ürün çöpe gitmek yerine sofraya ulaşır.", "Produce left in the field after harvest, or with an unusual shape, reaches your table instead of going to waste.", "Nach der Ernte übrig gebliebene oder unförmige Produkte kommen auf Ihren Tisch, statt weggeworfen zu werden."],
    ["Çiftçiyle alıcı doğrudan buluşur; fiyatı çiftçi belirler.", "Farmers and buyers connect directly; farmers set the price.", "Landwirte und Käufer kommen direkt zusammen; der Landwirt bestimmt den Preis."],
    ["Fotoğraf ve videolar yapay zekâyla denetlenir; indirilmiş ya da yapay görselle ilan verilemez.", "Photos and videos are checked; downloaded or AI-generated images cannot be used for listings.", "Fotos und Videos werden geprüft; heruntergeladene oder KI-generierte Bilder sind für Angebote nicht erlaubt."],
    ["Harita ve yol tarifi", "Map and directions", "Karte und Wegbeschreibung"],
    ["Tarlada randevu", "Farm visit appointment", "Termin auf dem Hof"],
    ["Çiftçinin müsait olduğu gün ve saatte gidip ürünü kendiniz toplayın.", "Visit when the farmer is available and harvest the produce yourself.", "Besuchen Sie den Hof, wenn der Landwirt Zeit hat, und ernten Sie selbst."],
    ["Birkaç saniyede hesap oluşturun; çiftçi olarak ürün ekleyin ya da alıcı olarak keşfetmeye başlayın.", "Create an account in seconds. Add produce as a farmer or start browsing as a buyer.", "Erstellen Sie in wenigen Sekunden ein Konto. Bieten Sie als Landwirt Produkte an oder stöbern Sie als Käufer."],
    ["Hemen başlayın", "Get started", "Jetzt loslegen"],
    ["Hasat Köprüsü", "Hasat Köprüsü", "Hasat Köprüsü"],
    ["Tarladan sofraya, aracısız", "From farm to table, directly", "Vom Feld auf den Tisch, direkt"],
    ["Yükleniyor…", "Loading…", "Wird geladen…"],
    ["Giriş", "Sign in", "Anmelden"],
    ["Giriş yap", "Sign in", "Anmelden"],
    ["Oturum aç", "Sign in", "Anmelden"],
    ["Çıkış yap", "Sign out", "Abmelden"],
    ["Hesap oluştur", "Create account", "Konto erstellen"],
    ["Hesap oluştur ve gir", "Create account and sign in", "Konto erstellen und anmelden"],
    ["Nasıl giriş yapacaksınız?", "How would you like to sign in?", "Wie möchten Sie sich anmelden?"],
    ["Ürün al", "Buy produce", "Produkte kaufen"],
    ["Ürün sat", "Sell produce", "Produkte verkaufen"],
    ["Çiftçi", "Farmer", "Landwirt"],
    ["Müşteri", "Customer", "Kunde"],
    ["Ad", "Name", "Name"],
    ["Ad soyad", "Full name", "Vor- und Nachname"],
    ["Çiftlik adı", "Farm name", "Name des Hofes"],
    ["E-posta", "Email", "E-Mail"],
    ["E-posta adresi", "Email address", "E-Mail-Adresse"],
    ["Telefon", "Phone", "Telefon"],
    ["Şifre", "Password", "Passwort"],
    ["Şifre (tekrar)", "Password (again)", "Passwort (wiederholen)"],
    ["Yeni şifre", "New password", "Neues Passwort"],
    ["Yeni şifre (tekrar)", "New password (again)", "Neues Passwort (wiederholen)"],
    ["Şifremi unuttum", "Forgot password", "Passwort vergessen"],
    ["Şifreyi göster", "Show password", "Passwort anzeigen"],
    ["Şifreyi gizle", "Hide password", "Passwort verbergen"],
    ["Şifreyi kaydet", "Save password", "Passwort speichern"],
    ["Şifreyi kaydet ve gir", "Save password and sign in", "Passwort speichern und anmelden"],
    ["Şifrenizi sıfırlayın", "Reset your password", "Passwort zurücksetzen"],
    ["Şifre sıfırlama bağlantısı kontrol ediliyor", "Checking password reset link", "Passwort-Zurücksetzungslink wird geprüft"],
    ["Yeni şifre belirle", "Set a new password", "Neues Passwort festlegen"],
    ["Hesabınız için yeni bir şifre oluşturun.", "Create a new password for your account.", "Erstellen Sie ein neues Passwort für Ihr Konto."],
    ["En az 6 karakter; en az bir küçük ve bir büyük harf. Güvenliğiniz için daha önce kullanmadığınız bir şifre seçin.", "At least 6 characters, including one lowercase and one uppercase letter. For your security, choose a password you have not used before.", "Mindestens 6 Zeichen, darunter ein Klein- und ein Großbuchstabe. Wählen Sie zu Ihrer Sicherheit ein bisher unbenutztes Passwort."],
    ["Şifreniz güncellendi", "Your password has been updated", "Ihr Passwort wurde aktualisiert"],
    ["Yeni şifrenizle hesabınıza giriş yapabilirsiniz.", "You can now sign in with your new password.", "Sie können sich jetzt mit Ihrem neuen Passwort anmelden."],
    ["Şifre güncellendi ancak kullanıcı bulunamadı. Lütfen giriş yapın.", "Password updated, but the user could not be found. Please sign in.", "Passwort aktualisiert, aber der Benutzer wurde nicht gefunden. Bitte melden Sie sich an."],
    ["Şifreniz güncellendi ancak oturum kapatılamadı:", "Password updated, but could not sign out:", "Passwort aktualisiert, aber die Abmeldung ist fehlgeschlagen:"],
    ["Giriş sayfasına dön", "Back to sign in", "Zurück zur Anmeldung"],
    ["Giriş sayfasına yönlendiriliyorsunuz…", "Redirecting to sign in…", "Weiterleitung zur Anmeldung…"],
    ["Şifremi unuttum — Hasat Köprüsü", "Forgot password — Hasat Köprüsü", "Passwort vergessen — Hasat Köprüsü"],
    ["Hesabınız oluşturuldu — Hasat Köprüsü", "Your account has been created — Hasat Köprüsü", "Ihr Konto wurde erstellt — Hasat Köprüsü"],
    ["Hesabınız oluşturuldu!", "Your account has been created!", "Ihr Konto wurde erstellt!"],
    ["Devam etmek için e-posta adresinize gönderdiğimiz doğrulama bağlantısını açın.", "Open the verification link we sent to your email to continue.", "Öffnen Sie den Bestätigungslink, den wir Ihnen per E-Mail gesendet haben, um fortzufahren."],
    ["E-postayı göremiyorsanız gereksiz veya spam klasörünüzü kontrol edin.", "If you don't see the email, check your junk or spam folder.", "Wenn Sie die E-Mail nicht sehen, prüfen Sie Ihren Junk- oder Spam-Ordner."],
    ["Hesabınıza bağlı e-posta adresini girin. Size şifre yenileme e-postası göndereceğiz.", "Enter the email address for your account. We'll send you a password reset email.", "Geben Sie die E-Mail-Adresse Ihres Kontos ein. Wir senden Ihnen eine E-Mail zum Zurücksetzen des Passworts."],
    ["Sıfırlama e-postası gönder", "Send password reset email", "E-Mail zum Zurücksetzen des Passworts senden"],
    ["E-postanızı kontrol edin", "Check your email", "Prüfen Sie Ihre E-Mail"],
    ["Eğer bu e-posta kayıtlıysa, sıfırlama talimatları gönderildi. Gelen kutunuzu ve spam klasörünüzü kontrol edin.", "If an account uses this email, reset instructions have been sent. Check your inbox and spam folder.", "Falls ein Konto mit dieser E-Mail-Adresse existiert, wurden Anweisungen zum Zurücksetzen gesendet. Prüfen Sie Ihren Posteingang und Spam-Ordner."],
    ["E-postada 6 haneli kod varsa aşağıya girin. E-postada sıfırlama düğmesi varsa ona tıklayarak devam edebilirsiniz.", "If the email contains a 6-digit code, enter it below. If it contains a reset button, click it to continue.", "Wenn die E-Mail einen 6-stelligen Code enthält, geben Sie ihn unten ein. Wenn sie eine Schaltfläche zum Zurücksetzen enthält, klicken Sie darauf, um fortzufahren."],
    ["E-postadaki doğrulama kodu", "Verification code from email", "Bestätigungscode aus der E-Mail"],
    ["Kodu doğrula ve devam et", "Verify code and continue", "Code bestätigen und fortfahren"],
    ["E-postayı yeniden gönder", "Resend email", "E-Mail erneut senden"],
    ["E-posta gönderilemedi:", "Could not send email:", "E-Mail konnte nicht gesendet werden:"],
    ["Sıfırlama e-postası gönderilemedi:", "Could not send password reset email:", "E-Mail zum Zurücksetzen des Passworts konnte nicht gesendet werden:"],
    ["Kod doğrulanamadı:", "Could not verify code:", "Code konnte nicht bestätigt werden:"],
    ["6 haneli kodu girin.", "Enter the 6-digit code.", "Geben Sie den 6-stelligen Code ein."],
    ["Kod doğrulandı ancak sıfırlama oturumu oluşturulamadı. E-postadaki düğmeyi kullanın veya yeni kod isteyin.", "Code verified, but a reset session could not be created. Use the email button or request a new code.", "Code bestätigt, aber es konnte keine Zurücksetzungssitzung erstellt werden. Verwenden Sie die Schaltfläche in der E-Mail oder fordern Sie einen neuen Code an."],
    ["Supabase bağlantısını kontrol edin.", "Check your Supabase connection.", "Überprüfen Sie Ihre Supabase-Verbindung."],
    ["Lütfen yeniden deneyin.", "Please try again.", "Bitte versuchen Sie es erneut."],
    ["Bağlantı kullanılamıyor", "Link unavailable", "Link nicht verfügbar"],
    ["Bağlantı kontrol edilemedi.", "Could not check the link.", "Der Link konnte nicht geprüft werden."],
    ["Sıfırlama bağlantısı doğrulanamadı.", "The reset link could not be verified.", "Der Zurücksetzungslink konnte nicht bestätigt werden."],
    ["Bu sıfırlama bağlantısı geçersiz veya süresi dolmuş.", "This reset link is invalid or has expired.", "Dieser Zurücksetzungslink ist ungültig oder abgelaufen."],
    ["İsterseniz giriş sayfasından yeni bir sıfırlama bağlantısı isteyin.", "You can request a new reset link from the sign-in page.", "Sie können auf der Anmeldeseite einen neuen Zurücksetzungslink anfordern."],
    ["En az 6 karakter; en az bir küçük ve bir büyük harf.", "At least 6 characters, including one lowercase and one uppercase letter.", "Mindestens 6 Zeichen, darunter ein Klein- und ein Großbuchstabe."],
    ["Şifre en az 6 karakter olmalı; en az bir küçük ve bir büyük harf içermelidir.", "Password must be at least 6 characters and include an uppercase and a lowercase letter.", "Das Passwort muss mindestens 6 Zeichen lang sein und einen Groß- sowie einen Kleinbuchstaben enthalten."],
    ["Şifreler aynı değil.", "Passwords do not match.", "Die Passwörter stimmen nicht überein."],
    ["Kaydediliyor…", "Saving…", "Wird gespeichert…"],
    ["Şifre güncellenemedi:", "Could not update password:", "Passwort konnte nicht aktualisiert werden:"],
    ["Şifre güncellendi ancak oturum bulunamadı. Giriş sayfasından oturum açın.", "Password updated, but no session was found. Sign in from the sign-in page.", "Passwort aktualisiert, aber keine Sitzung gefunden. Bitte melden Sie sich an."],
    ["Geçerli bir e-posta adresi girin.", "Enter a valid email address.", "Geben Sie eine gültige E-Mail-Adresse ein."],
    ["Geçerli e-posta adresinizi ve şifrenizi girin.", "Enter your valid email address and password.", "Geben Sie Ihre gültige E-Mail-Adresse und Ihr Passwort ein."],
    ["Kullanıcı adı ve şifre gerekli.", "Username and password are required.", "Benutzername und Passwort sind erforderlich."],
    ["Kullanıcı adı ya da şifre hatalı.", "Incorrect username or password.", "Benutzername oder Passwort ist falsch."],
    ["Giriş yapılamadı.", "Sign-in failed.", "Anmeldung fehlgeschlagen."],
    ["Hesap oluşturulamadı.", "Could not create account.", "Konto konnte nicht erstellt werden."],
    ["Hesap oluşturuldu.", "Account created.", "Konto erstellt."],
    ["Şifre sıfırlama bağlantısı gönderildi.", "Password reset link sent.", "Link zum Zurücksetzen des Passworts gesendet."],
    ["E-posta gönderildiyse şifre sıfırlama bağlantısı yakında ulaşır.", "If the email was sent, the password reset link should arrive shortly.", "Falls die E-Mail gesendet wurde, sollte der Link zum Zurücksetzen des Passworts in Kürze eintreffen."],
    ["Uygulama", "App", "App"],
    ["Anasayfa", "Home", "Startseite"],
    ["Keşfet", "Explore", "Entdecken"],
    ["Sepet", "Cart", "Warenkorb"],
    ["Siparişler", "Orders", "Bestellungen"],
    ["Profil", "Profile", "Profil"],
    ["Harita", "Map", "Karte"],
    ["Kamera", "Camera", "Kamera"],
    ["Sına", "Verify", "Prüfen"],
    ["Denetim", "Reviews", "Prüfungen"],
    ["Ürünlerim", "My products", "Meine Produkte"],
    ["Ürün Ekle", "Add product", "Produkt hinzufügen"],
    ["Kazanç", "Earnings", "Einnahmen"],
    ["Kaydet", "Save", "Speichern"],
    ["Güncelle", "Update", "Aktualisieren"],
    ["Sil", "Delete", "Löschen"],
    ["İptal", "Cancel", "Abbrechen"],
    ["Kapat", "Close", "Schließen"],
    ["Devam", "Continue", "Weiter"],
    ["Ara", "Search", "Suchen"],
    ["Ürün ara", "Search produce", "Produkte suchen"],
    ["Ürün seçin", "Choose a product", "Produkt auswählen"],
    ["Listeden bir ürün seçin", "Choose a product from the list", "Wählen Sie ein Produkt aus der Liste"],
    ["Ürün ekle", "Add product", "Produkt hinzufügen"],
    ["Ürün", "Product", "Produkt"],
    ["Miktar", "Quantity", "Menge"],
    ["Fiyat", "Price", "Preis"],
    ["Açıklama", "Description", "Beschreibung"],
    ["Açıklama ekle", "Add a description", "Beschreibung hinzufügen"],
    ["Açıklamayı kaydet", "Save description", "Beschreibung speichern"],
    ["Fotoğraf", "Photo", "Foto"],
    ["Fotoğraf ekle", "Add photo", "Foto hinzufügen"],
    ["Fotoğrafı kaldır", "Remove photo", "Foto entfernen"],
    ["Fotoğraf yok: denetlenemez", "No photo: cannot be checked", "Kein Foto: Prüfung nicht möglich"],
    ["Fotoğraf denetimi", "Photo check", "Fotoprüfung"],
    ["Fotoğrafı denetle", "Check photo", "Foto prüfen"],
    ["Fotoğraf denetimi: ", "Photo check: ", "Fotoprüfung: "],
    ["Fotoğrafı denetle ve miktarı tahmin et", "Check photo and estimate quantity", "Foto prüfen und Menge schätzen"],
    ["Fotoğraf inceleniyor…", "Checking photo…", "Foto wird geprüft…"],
    ["Fotoğraf okunamadı", "Could not read the photo", "Foto konnte nicht gelesen werden"],
    ["Fotoğraf eklendi", "Photo added", "Foto hinzugefügt"],
    ["İlan fotoğrafı", "Listing photo", "Angebotsfoto"],
    ["İlan fotoğrafını seçin", "Choose a listing photo", "Angebotsfoto auswählen"],
    ["İlan seçin…", "Choose a listing…", "Angebot auswählen…"],
    ["İlan yok", "No listings", "Keine Angebote"],
    ["Henüz ilan yok.", "No listings yet.", "Noch keine Angebote."],
    ["Listede bulunamadı. Sebze, meyve eklenebilir.", "Not found in the list. You can add a vegetable or fruit.", "Nicht in der Liste gefunden. Sie können Gemüse oder Obst hinzufügen."],
    ["Sepete ekle", "Add to cart", "In den Warenkorb"],
    ["Sepet yükleniyor; lütfen tekrar deneyin.", "Cart is loading; please try again.", "Warenkorb wird geladen; bitte versuchen Sie es erneut."],
    ["Sepet yükleniyor…", "Loading cart…", "Warenkorb wird geladen…"],
    ["Sepet boş", "Cart is empty", "Der Warenkorb ist leer"],
    ["Sipariş", "Order", "Bestellung"],
    ["Siparişlerim", "My orders", "Meine Bestellungen"],
    ["Bekleyen sipariş yok.", "No pending orders.", "Keine offenen Bestellungen."],
    ["Teslim edilen sipariş yok.", "No delivered orders.", "Keine zugestellten Bestellungen."],
    ["Sipariş kaydedilemedi", "Could not save order", "Bestellung konnte nicht gespeichert werden"],
    ["Onay bekliyor", "Awaiting confirmation", "Wartet auf Bestätigung"],
    ["Teslim edildi", "Delivered", "Zugestellt"],
    ["Teslim al", "Pick up", "Abholen"],
    ["Tarlaya randevu", "Farm visit appointment", "Termin auf dem Hof"],
    ["Randevu saatleri", "Appointment times", "Termine"],
    ["Randevu saatleri kaydedildi", "Appointment times saved", "Termine gespeichert"],
    ["Henüz randevu yok.", "No appointments yet.", "Noch keine Termine."],
    ["Randevu seç", "Choose an appointment", "Termin auswählen"],
    ["Başka bir gün seçin.", "Choose another day.", "Wählen Sie einen anderen Tag."],
    ["Çiftçi bu gün müsait değil; başka bir gün seçin.", "The farmer is unavailable that day; choose another day.", "Der Landwirt ist an diesem Tag nicht verfügbar; wählen Sie einen anderen Tag."],
    ["Hiç açık saat yok: müşteriler tarlaya gelmek için randevu alamaz.", "There are no available times, so customers cannot book a farm visit.", "Es sind keine Zeiten verfügbar; Kunden können keinen Hofbesuch buchen."],
    ["Gün seçip müsait olmadığınız saatlere dokunarak kapatın.", "Choose a day and tap the times you are unavailable to close them.", "Wählen Sie einen Tag und tippen Sie auf die Zeiten, zu denen Sie nicht verfügbar sind."],
    ["Hepsini bu hesaba ekle", "Add all to this account", "Alle zu diesem Konto hinzufügen"],
    ["Profil kaydet", "Save profile", "Profil speichern"],
    ["Profili kaydet", "Save profile", "Profil speichern"],
    ["Profil kaydedildi", "Profile saved", "Profil gespeichert"],
    ["Yayında ürün yok.", "No products are listed.", "Keine Produkte veröffentlicht."],
    ["Henüz ürün eklemediniz.", "You have not added any products yet.", "Sie haben noch keine Produkte hinzugefügt."],
    ["Bu ilan için alınmış randevu var, silinemez", "This listing has a booked appointment and cannot be deleted.", "Für dieses Angebot gibt es einen gebuchten Termin; es kann nicht gelöscht werden."],
    ["Emin misiniz? Evet, sil", "Are you sure? Yes, delete", "Sind Sie sicher? Ja, löschen"],
    ["İlanı sil", "Delete listing", "Angebot löschen"],
    ["Konum alınıyor…", "Getting location…", "Standort wird ermittelt…"],
    ["Konum izni verilmedi ya da bu sayfada engelli.", "Location permission was denied or is blocked on this page.", "Der Standortzugriff wurde verweigert oder ist auf dieser Seite blockiert."],
    ["Konum bulunamadı.", "Location could not be found.", "Standort konnte nicht gefunden werden."],
    ["Konum kaydedilemedi", "Could not save location", "Standort konnte nicht gespeichert werden"],
    ["Konum silindi. Yeniden seçebilirsiniz.", "Location deleted. You can choose it again.", "Standort gelöscht. Sie können ihn erneut auswählen."],
    ["Kaydedilen konumu sil", "Delete saved location", "Gespeicherten Standort löschen"],
    ["En fazla 20 konum kaydedilebilir; önce birini silin.", "You can save up to 20 locations; delete one first.", "Sie können bis zu 20 Standorte speichern; löschen Sie zuerst einen."],
    ["Yaklaşık konum: il ya da ilçe merkezine yönlendirir.", "Approximate location: directions lead to the city or district center.", "Ungefährer Standort: Die Wegbeschreibung führt zum Stadt- oder Kreiszentrum."],
    ["Yorum yapın", "Leave a review", "Bewerten"],
    ["Henüz yorum yok.", "No reviews yet.", "Noch keine Bewertungen."],
    ["İlk yorumu siz yazın.", "Be the first to leave a review.", "Schreiben Sie die erste Bewertung."],
    ["Yorum yazın", "Write a review", "Bewertung schreiben"],
    ["Yorumu gönder", "Submit review", "Bewertung senden"],
    ["Yorumu güncelle", "Update review", "Bewertung aktualisieren"],
    ["Lütfen puan seçin", "Please choose a rating", "Bitte wählen Sie eine Bewertung"],
    ["Yorum yapın", "Leave a review", "Bewerten"],
    ["Ürün nasıldı? Lezzet, tazelik, çiftçiyle iletişim…", "How was the product? Taste, freshness, and communication with the farmer…", "Wie war das Produkt? Geschmack, Frische und Kontakt zum Landwirt…"],
    ["Herkes yorum yazabilir. Puan vermek için bu ürünü sipariş etmiş olmanız gerekir; yorumunuz puansız yayınlanır.", "Anyone can leave a review. To give a rating, you must have ordered this product; otherwise your review is published without a rating.", "Jeder kann eine Bewertung schreiben. Für eine Sternebewertung müssen Sie dieses Produkt bestellt haben; andernfalls wird Ihre Bewertung ohne Sterne veröffentlicht."],
    ["Fotoğraf doğrulandı", "Photo verified", "Foto verifiziert"],
    ["Güvenilir", "Looks reliable", "Wirkt vertrauenswürdig"],
    ["Şüpheli yanları var", "Some signs are suspicious", "Einige Hinweise sind verdächtig"],
    ["Güvenilmez", "Unreliable", "Nicht vertrauenswürdig"],
    ["Metadata Worker incelemesi", "Metadata Worker check", "Metadatenprüfung durch Worker"],
    ["Metadata tutarlı", "Metadata is consistent", "Metadaten sind konsistent"],
    ["Bazı metadata işaretleri eksik", "Some metadata indicators are missing", "Einige Metadatenhinweise fehlen"],
    ["Metadata desteği yetersiz", "Insufficient metadata evidence", "Unzureichende Metadatenhinweise"],
    ["Sonuç yok", "No result", "Kein Ergebnis"],
    ["Kamera:", "Camera:", "Kamera:"],
    ["Yazılım:", "Software:", "Software:"],
    ["Biçim:", "Format:", "Format:"],
    ["Bu fotoğraf Kamera ekranında metadata Worker’ı ile incelendi. Burada yapay zekâ analizi ve miktar tahmini çalıştırılmaz; miktarı kendiniz girin. Metadata puanı gerçekliği kanıtlamaz.", "This photo was checked by the metadata Worker in the Camera screen. AI analysis and quantity estimates do not run here; enter the quantity yourself. A metadata score does not prove authenticity.", "Dieses Foto wurde im Kamerabereich vom Metadaten-Worker geprüft. Hier gibt es keine KI-Analyse oder Mengenschätzung; geben Sie die Menge selbst ein. Ein Metadatenwert beweist nicht die Echtheit."],
    ["Yapay zekâ bu görünümde kullanılamıyor.", "AI is unavailable in this view.", "KI ist in dieser Ansicht nicht verfügbar."],
    ["Filtre modu", "Review mode", "Prüfmodus"],
    ["Filtre modu, ilan fotoğraflarının doğruluğunu eleştirel gözle denetler.", "Review mode critically checks listing photos.", "Der Prüfmodus kontrolliert Angebotsfotos kritisch."],
    ["Denetim (Filtre) modunu aç", "Open review mode", "Prüfmodus öffnen"],
    ["İncelenmemiş ilanı incele", "Review unchecked listing", "Ungeprüftes Angebot prüfen"],
    ["İnceleniyor…", "Checking…", "Wird geprüft…"],
    ["Yeniden incele", "Check again", "Erneut prüfen"],
    ["Renk modları", "Appearance", "Darstellung"],
    ["Renk modu", "Appearance", "Darstellung"],
    ["Tema", "Theme", "Design"],
    ["Otomatik", "Automatic", "Automatisch"],
    ["Açık", "Light", "Hell"],
    ["Koyu", "Dark", "Dunkel"],
    ["Arkaplan rengi", "Background color", "Hintergrundfarbe"],
    ["Menü rengi", "Menu color", "Menüfarbe"],
    ["Varsayılan", "Default", "Standard"],
    ["Varsayılana dön", "Restore default", "Standard wiederherstellen"],
    ["Tarla", "Field", "Feld"],
    ["Krem", "Cream", "Creme"],
    ["Beyaz", "White", "Weiß"],
    ["Yeşil", "Green", "Grün"],
    ["Mavi", "Blue", "Blau"],
    ["Toprak", "Earth", "Erde"],
    ["Lavanta", "Lavender", "Lavendel"],
    ["Pembe", "Pink", "Rosa"],
    ["Telefon kamerasıyla tek kare çek", "Take a single photo with your phone camera", "Ein einzelnes Foto mit der Handykamera aufnehmen"],
    ["Fotoğraf seç", "Choose photo", "Foto auswählen"],
    ["Fotoğraf okunamadı", "Could not read photo", "Foto konnte nicht gelesen werden"],
    ["Metadata puanı düşük", "Low metadata score", "Niedriger Metadatenwert"],
    ["EXIF kamera", "EXIF camera", "EXIF-Kamera"],
    ["Kamera bilgisi EXIF içinde mevcut.", "Camera information is present in EXIF.", "Kamerainformationen sind in den EXIF-Daten vorhanden."],
    ["Metadata puanı yalnızca metadata ipuçlarına dayanır; fotoğrafın gerçekliğini tek başına kanıtlamaz.", "The metadata score is based only on metadata clues; it cannot prove that a photo is authentic.", "Der Metadatenwert basiert nur auf Metadatenhinweisen und kann die Echtheit eines Fotos nicht beweisen."],
    ["Kayıt", "Record", "Aufzeichnung"],
    ["Başarılı", "Successful", "Erfolgreich"],
    ["Hata", "Error", "Fehler"],
    ["İşlem başarısız", "The operation failed", "Der Vorgang ist fehlgeschlagen"],
    ["Geçerli bir stok miktarı girin", "Enter a valid stock quantity", "Geben Sie eine gültige Lagerbestandmenge ein"],
    ["Yükleniyor", "Loading", "Wird geladen"],
    ["Bekleyin…", "Please wait…", "Bitte warten…"],
    ["Ödeme", "Payment", "Zahlung"],
    ["Toplam", "Total", "Gesamt"],
    ["Adet", "Items", "Stück"],
    ["kg", "kg", "kg"],
    ["Sebze", "Vegetables", "Gemüse"],
    ["Meyve", "Fruit", "Obst"],
    ["Süt ürünleri", "Dairy", "Milchprodukte"],
    ["Domates", "Tomato", "Tomate"],
    ["Salatalık", "Cucumber", "Gurke"],
    ["Biber", "Pepper", "Paprika"],
    ["Patlıcan", "Eggplant", "Aubergine"],
    ["Patates", "Potato", "Kartoffel"],
    ["Soğan", "Onion", "Zwiebel"],
    ["Elma", "Apple", "Apfel"],
    ["Armut", "Pear", "Birne"],
    ["Üzüm", "Grapes", "Trauben"],
    ["Çilek", "Strawberry", "Erdbeere"],
    ["Kiraz", "Cherry", "Kirsche"],
    ["Şeftali", "Peach", "Pfirsich"],
    ["Erik", "Plum", "Pflaume"],
    ["Karpuz", "Watermelon", "Wassermelone"],
    ["Kavun", "Melon", "Melone"],
    ["Ispanak", "Spinach", "Spinat"],
    ["Marul", "Lettuce", "Salat"],
    ["Havuç", "Carrot", "Karotte"],
    ["Kabak", "Squash", "Kürbis"],
    ["Lahana", "Cabbage", "Kohl"],
    ["Brokoli", "Broccoli", "Brokkoli"],
    ["Sarımsak", "Garlic", "Knoblauch"],
    ["Portakal", "Orange", "Orange"],
    ["Mandalina", "Mandarin", "Mandarine"],
    ["Limon", "Lemon", "Zitrone"],
    ["Nar", "Pomegranate", "Granatapfel"],
    ["Kayısı", "Apricot", "Aprikose"],
    ["İncir", "Fig", "Feige"],
    ["Ceviz", "Walnut", "Walnuss"],
    ["Fındık", "Hazelnut", "Haselnuss"],
    ["Süt", "Milk", "Milch"],
    ["Peynir", "Cheese", "Käse"],
    ["Yoğurt", "Yogurt", "Joghurt"],
    ["Çiftçi de alıcı da birkaç adımda başlar.", "Farmers and buyers can get started in just a few steps.", "Landwirte und Käufer können in wenigen Schritten loslegen."],
    ["Çiftçi olarak oturum açmak için çiftlik adınızı yazın.", "Enter your farm name to sign in as a farmer.", "Geben Sie Ihren Hofnamen ein, um sich als Landwirt anzumelden."],
    ["Çiftçi rolü için çiftlik adı gerekli.", "A farm name is required for the farmer role.", "Für die Rolle „Landwirt“ ist ein Hofname erforderlich."],
    ["Kullanıcı adı ya da şifre hatalı.", "Incorrect username or password.", "Benutzername oder Passwort ist falsch."],
    ["Kullanıcı adı, çiftlik adı ya da şifre hatalı.", "Incorrect username, farm name, or password.", "Benutzername, Hofname oder Passwort ist falsch."],
    ["Henüz kayıtlı bir kullanıcı yok. Önce “Hesap oluştur” sekmesinden hesabınızı oluşturun.", "No account is registered yet. Create one in the “Create account” tab first.", "Es ist noch kein Konto registriert. Erstellen Sie zuerst eines über „Konto erstellen“."],
    ["Geçerli e-posta adresinizi ve şifrenizi girin.", "Enter your valid email address and password.", "Geben Sie Ihre gültige E-Mail-Adresse und Ihr Passwort ein."],
    ["Giriş yapılamadı:", "Sign-in failed:", "Anmeldung fehlgeschlagen:"],
    ["Hesap oluşturulamadı. E-posta adresini ve Supabase ayarlarını denetleyin.", "Could not create account. Check the email address and Supabase settings.", "Konto konnte nicht erstellt werden. Prüfen Sie die E-Mail-Adresse und die Supabase-Einstellungen."],
    ["Hesap oluşturuldu. Giriş yapmadan önce e-posta adresinize gönderilen doğrulama bağlantısını açın.", "Account created. Open the verification link sent to your email before signing in.", "Konto erstellt. Öffnen Sie vor der Anmeldung den Bestätigungslink aus Ihrer E-Mail."],
    ["E-posta gönderildiyse şifre sıfırlama bağlantısı yakında ulaşır.", "If the email was sent, the password reset link should arrive shortly.", "Falls die E-Mail gesendet wurde, sollte der Link zum Zurücksetzen des Passworts in Kürze eintreffen."],
    ["Şifreniz yalnızca bir özet olarak saklanır; geri getirilemez. Şifreyi sıfırlarsanız ilanlarınız, siparişleriniz ve profiliniz kalır, yalnızca yeni bir şifre belirlersiniz.", "Your password is stored only as a hash and cannot be recovered. Resetting it keeps your listings, orders, and profile; you only choose a new password.", "Ihr Passwort wird nur als Hash gespeichert und kann nicht wiederhergestellt werden. Beim Zurücksetzen bleiben Angebote, Bestellungen und Profil erhalten; Sie legen nur ein neues Passwort fest."],
    ["Hesabınız claude.ai hesabınıza bağlıdır. Şifreniz düz metin olarak saklanmaz.", "Your account is linked to your claude.ai account. Your password is not stored in plain text.", "Ihr Konto ist mit Ihrem claude.ai-Konto verknüpft. Ihr Passwort wird nicht im Klartext gespeichert."],
    ["Çevrimdışı mod: hesap yalnızca bu cihazda saklanır.", "Offline mode: the account is stored only on this device.", "Offline-Modus: Das Konto wird nur auf diesem Gerät gespeichert."],
    ["Kullanıcı adı ve şifre gerekli.", "Username and password are required.", "Benutzername und Passwort sind erforderlich."],
    ["Hesap silme işlemi başarısız oldu.", "Could not delete the account.", "Das Konto konnte nicht gelöscht werden."],
    ["Hesabını kalıcı olarak sil", "Permanently delete your account", "Konto dauerhaft löschen"],
    ["Hesabınızı silmek için onay kutusunu işaretleyin.", "Check the box to confirm account deletion.", "Aktivieren Sie das Kontrollkästchen, um die Kontolöschung zu bestätigen."],
    ["Hesabınız ve profil bilgileriniz silindi.", "Your account and profile information have been deleted.", "Ihr Konto und Ihre Profilinformationen wurden gelöscht."],
    ["Cihazdaki profil bilgileri temizlenemedi.", "Could not clear profile information from this device.", "Profilinformationen auf diesem Gerät konnten nicht gelöscht werden."],
    ["Sadece çiftçi durumu güncelleyebilir", "Only the farmer can update the status", "Nur der Landwirt kann den Status aktualisieren"],
    ["Bekleyen sipariş yok.", "No pending orders.", "Keine offenen Bestellungen."],
    ["Teslim edilen sipariş yok.", "No delivered orders.", "Keine zugestellten Bestellungen."],
    ["Sipariş kaydedilemedi", "Could not save order", "Bestellung konnte nicht gespeichert werden"],
    ["Fotoğraf eklendi", "Photo added", "Foto hinzugefügt"],
    ["Fotoğraf okunamadı", "Could not read the photo", "Foto konnte nicht gelesen werden"],
    ["Fotoğraf seçilmedi", "No photo selected", "Kein Foto ausgewählt"],
    ["Profil fotoğrafı (isteğe bağlı)", "Profile photo (optional)", "Profilfoto (optional)"],
    ["Telefon (isteğe bağlı; profilinizi açan herkes görür)", "Phone (optional; visible to anyone who opens your profile)", "Telefon (optional; für alle sichtbar, die Ihr Profil öffnen)"],
    ["Açıklamayı kaydet", "Save description", "Beschreibung speichern"],
    ["Yeni stok", "New stock", "Neuer Bestand"],
    ["Stoğu güncelle", "Update stock", "Lagerbestand aktualisieren"],
    ["Stok: ", "Stock: ", "Bestand: "],
    ["Stok yetersiz: ", "Insufficient stock: ", "Nicht genügend Bestand: "],
    ["Stok güncellendi ✓", "Stock updated ✓", "Bestand aktualisiert ✓"],
    ["Stok güncellenemedi", "Could not update stock", "Bestand konnte nicht aktualisiert werden"],
    ["Stok bitti, güncelleyin", "Out of stock — update it", "Kein Bestand — bitte aktualisieren"],
    ["Listeden bir ürün seçin", "Choose a product from the list", "Wählen Sie ein Produkt aus der Liste"],
    ["Ad, miktar ve fiyat gerekli", "Name, quantity, and price are required", "Name, Menge und Preis sind erforderlich"],
    ["Ürün yayında", "Product listed", "Produkt veröffentlicht"],
    ["Ürün nasıldı? Lezzet, tazelik, çiftçiyle iletişim…", "How was the product? Taste, freshness, and communication with the farmer…", "Wie war das Produkt? Geschmack, Frische und Kontakt zum Landwirt…"],
    ["Henüz yorum yok. İlk yorumu siz yazın.", "No reviews yet. Be the first to write one.", "Noch keine Bewertungen. Schreiben Sie die erste."],
    ["Puanınız", "Your rating", "Ihre Bewertung"],
    ["Yanıt gönder", "Send reply", "Antwort senden"],
    ["Bu ilan için alınmış randevu var, silinemez", "This listing has a booked appointment and cannot be deleted.", "Für dieses Angebot gibt es einen gebuchten Termin; es kann nicht gelöscht werden."],
    ["Bu çiftçi önümüzdeki 7 gün tarlada randevu için açık saat bırakmamış. Başka bir teslimat yöntemi seçin.", "This farmer has no farm-visit appointments available in the next 7 days. Choose another delivery method.", "Dieser Landwirt hat in den nächsten 7 Tagen keine Termine für Hofbesuche. Wählen Sie eine andere Liefermethode."],
    ["Çiftçi bu gün müsait değil; başka bir gün seçin.", "The farmer is unavailable that day; choose another day.", "Der Landwirt ist an diesem Tag nicht verfügbar; wählen Sie einen anderen Tag."],
    ["Randevu saatleri kaydedildi", "Appointment times saved", "Termine gespeichert"],
    ["Hiç açık saat yok: müşteriler tarlaya gelmek için randevu alamaz.", "There are no available times, so customers cannot book a farm visit.", "Es sind keine Zeiten verfügbar; Kunden können keinen Hofbesuch buchen."],
    ["Ürünler hazır kasa ile teslim alınamaz.", "Products cannot be picked up as a prepared crate.", "Produkte können nicht als vorbereitete Kiste abgeholt werden."],
    ["Metadata puanı düşük", "Low metadata score", "Niedriger Metadatenwert"],
    ["Kamera bilgisi EXIF içinde mevcut. Metadata değiştirilebilir veya başka dosyaya eklenebilir; bu kesin doğrulama değildir.", "Camera information is present in EXIF. Metadata can be changed or copied to another file; this is not definitive verification.", "Kamerainformationen sind in den EXIF-Daten vorhanden. Metadaten können geändert oder in eine andere Datei kopiert werden; dies ist kein eindeutiger Echtheitsnachweis."],
    ["Worker puanı yalnızca metadata ipuçlarına dayanır; fotoğrafın gerçekliğini tek başına kanıtlamaz.", "The Worker score is based only on metadata clues and cannot prove that a photo is authentic.", "Der Worker-Wert basiert nur auf Metadatenhinweisen und kann die Echtheit eines Fotos nicht beweisen."],
    ["Bu kare özgün fotoğraf dosyasından gelmediği için gömülü fotoğraf metadata bilgisi incelenemedi.", "This frame did not come from an original photo file, so embedded photo metadata could not be checked.", "Dieses Bild stammt nicht aus einer Originalfotodatei, daher konnten eingebettete Fotometadaten nicht geprüft werden."],
    ["Telefon kamerasıyla tek kare çek", "Take a single photo with your phone camera", "Ein einzelnes Foto mit der Handykamera aufnehmen"],
    ["Fotoğrafı eleştir", "Review photo", "Foto prüfen"],
    ["Fotoğraf denetimi", "Photo check", "Fotoprüfung"],
    ["Doğruluk puanı", "Authenticity score", "Echtheitswert"],
    ["Fotoğrafta görünen ürün sayısı:", "Number of products visible in the photo:", "Anzahl der auf dem Foto sichtbaren Produkte:"],
    ["Yaklaşık bir tahmindir; gerçek miktarı siz girin.", "This is an estimate; enter the actual quantity yourself.", "Dies ist eine Schätzung; geben Sie die tatsächliche Menge selbst ein."],
    ["Ürün görünmüyor", "No product visible", "Kein Produkt sichtbar"],
    ["Aynı fotoğraf başka bir ilanda da kullanılıyor:", "The same photo is also used in another listing:", "Dasselbe Foto wird auch in einem anderen Angebot verwendet:"],
    ["Aynı fotoğraf başka bir çiftçinin ilanında da kullanılmış:", "The same photo was also used in another farmer’s listing:", "Dasselbe Foto wurde auch im Angebot eines anderen Landwirts verwendet:"],
    ["Aynı fotoğraf başka bir ilanınızda da kullanılmış:", "The same photo was also used in another one of your listings:", "Dasselbe Foto wurde auch in einem Ihrer anderen Angebote verwendet:"],
    ["Fotoğrafta ürün görünmüyor.", "No product is visible in the photo.", "Auf dem Foto ist kein Produkt zu sehen."],
    ["Ürün kusurlu görünüyor ama ilanda belirtilmemiş.", "The product appears damaged, but this is not mentioned in the listing.", "Das Produkt wirkt beschädigt, aber dies wird im Angebot nicht erwähnt."],
    ["Fotoğraf çok karanlık.", "The photo is too dark.", "Das Foto ist zu dunkel."],
    ["Fotoğraf aşırı parlak; ürün rengi seçilmiyor.", "The photo is overexposed; the product’s color is unclear.", "Das Foto ist überbelichtet; die Farbe des Produkts ist nicht erkennbar."],
    ["Fotoğraf bulanık görünüyor.", "The photo appears blurry.", "Das Foto wirkt unscharf."],
    ["Emin misiniz? Evet, sil", "Are you sure? Yes, delete", "Sind Sie sicher? Ja, löschen"],
    ["Gün seçip müsait olmadığınız saatlere dokunarak kapatın.", "Choose a day and tap the times you are unavailable to close them.", "Wählen Sie einen Tag und tippen Sie auf die Zeiten, zu denen Sie nicht verfügbar sind."],
    ["Saatleri kaydet", "Save times", "Zeiten speichern"],
    ["Randevu saatleri", "Appointment times", "Termine"],
    ["Açıklama ekle", "Add a description", "Beschreibung hinzufügen"],
    ["Ürün ara", "Search produce", "Produkte suchen"],
    ["Ürün seçin", "Choose a product", "Produkt auswählen"],
    ["Kamera bilgisi bulunamadı", "Camera information not found", "Keine Kamerainformationen gefunden"],
    ["Fotoğraf doğrulandı", "Photo verified", "Foto verifiziert"],
    ["Güvenilmez fotoğrafla yayınlanamaz", "Cannot publish with an unreliable photo", "Veröffentlichung mit einem nicht vertrauenswürdigen Foto nicht möglich"],
    ["Yapay zekâ analizi ve miktar tahmini çalıştırılmaz; miktarı kendiniz girin.", "AI analysis and quantity estimates do not run here; enter the quantity yourself.", "Hier gibt es keine KI-Analyse oder Mengenschätzung; geben Sie die Menge selbst ein."],
    ["Filtre", "Filter", "Filter"],
    ["Bu sayfa claude.ai içinde açıldığı için tarayıcı konum iznine izin vermiyor.", "This page is open inside claude.ai, which does not allow browser location access.", "Diese Seite ist in claude.ai geöffnet, das keinen Zugriff auf den Browserstandort erlaubt."],
    ["Konum izni verilmedi ya da bu sayfada engelli. Tarayıcının adres çubuğundaki konum simgesinden ya da telefon ayarlarından izin verebilirsiniz.", "Location permission was denied or blocked. Allow it from the location icon in the browser address bar or in your phone settings.", "Der Standortzugriff wurde verweigert oder blockiert. Erlauben Sie ihn über das Standortsymbol in der Adressleiste oder in den Telefoneinstellungen."],
    ["Konum zamanında bulunamadı; açık alanda tekrar deneyin.", "Location could not be found in time; try again outdoors.", "Der Standort konnte nicht rechtzeitig ermittelt werden; versuchen Sie es im Freien erneut."],
    ["Konum bulunamadı; telefonun konum servisleri kapalı olabilir.", "Location could not be found; location services on your phone may be off.", "Standort nicht gefunden; möglicherweise sind die Standortdienste Ihres Telefons ausgeschaltet."],
    ["Konum alınamadı.", "Could not get location.", "Standort konnte nicht abgerufen werden."],
    ["Konum Türkiye dışında görünüyor", "Location appears to be outside Türkiye", "Der Standort scheint außerhalb der Türkei zu liegen"],
    ["Konum alınamıyor", "Location unavailable", "Standort nicht verfügbar"],
    ["İstediğiniz miktarı seçin; ilan fotoğrafını \"Sına\" ile kendiniz de denetleyin.", "Choose the amount you want; you can also check listing photos with “Verify.”", "Wählen Sie die gewünschte Menge; mit „Prüfen“ können Sie Angebotsfotos selbst kontrollieren."],
    ["Kayıtlı konumu sil", "Delete saved location", "Gespeicherten Standort löschen"],
    ["Randevu saatleri kaydedildi ✓", "Appointment times saved ✓", "Termine gespeichert ✓"],
    ["Hesap silinemedi. Supabase silme işlevinin kurulu olduğunu ve bağlantınızı denetleyin.", "Could not delete the account. Check that the Supabase deletion function is installed and verify your connection.", "Konto konnte nicht gelöscht werden. Prüfen Sie, ob die Supabase-Löschfunktion eingerichtet ist und die Verbindung funktioniert."],
    ["Hesabınız silindi; cihazdaki bazı profil bilgileri temizlenemedi.", "Your account was deleted, but some profile information could not be cleared from this device.", "Ihr Konto wurde gelöscht, aber einige Profilinformationen konnten nicht von diesem Gerät entfernt werden."],
    ["Bilgisayara yükle", "Upload from computer", "Vom Computer hochladen"],
    ["Fotoğraf eklendi ✓", "Photo added ✓", "Foto hinzugefügt ✓"],
    ["Bu ilanın fotoğrafını sınayın", "Check this listing photo", "Dieses Angebotsfoto prüfen"],
    ["Çiftçi siparişinizi hazır kasada hazırlar, siz teslim alırsınız. Ücreti çiftçi belirler.", "The farmer prepares your order in a crate for pickup. The farmer sets the price.", "Der Landwirt stellt Ihre Bestellung in einer Kiste zur Abholung bereit und legt den Preis fest."],
    ["Örn. İlaçsız yetiştirildi, dün toplandı. Tarladan kendiniz de alabilirsiniz. Hafta içi 17:00'den sonra uygunum.", "E.g. Grown without pesticides, harvested yesterday. You can also pick it up at the farm. Available after 5 p.m. on weekdays.", "Z. B. Ohne Pestizide angebaut, gestern geerntet. Sie können es auch direkt auf dem Hof abholen. Unter der Woche ab 17 Uhr verfügbar."],
    ["Müşteriler \"Tarlaya gidip kendin topla\" seçince bu saatlerden randevu alır. Müsait olmadığınız saatlere dokunarak kapatın; günlere göre kapatmak için önce günü seçin.", "Customers book these times when they choose “Visit the farm and harvest it yourself.” Tap the times you are unavailable to close them; choose a day first to close times by day.", "Kunden buchen diese Zeiten, wenn sie „Zum Hof fahren und selbst ernten“ wählen. Tippen Sie auf Zeiten, zu denen Sie nicht verfügbar sind, um sie zu schließen. Wählen Sie zuerst einen Tag, um Zeiten tageweise zu sperren."],
    ["Ürün yayında ✓", "Product listed ✓", "Produkt veröffentlicht ✓"],
    ["Çiftçi paneli", "Farmer dashboard", "Landwirtebereich"],
    ["Bağlı tüm kameralar (telefon, web kamerası, USB) ilk izinden sonra listelenir.", "All connected cameras (phone, webcam, USB) appear after the first permission grant.", "Alle verbundenen Kameras (Telefon, Webcam, USB) werden nach der ersten Berechtigung angezeigt."],
    ["Bu görünüm canlı kameraya izin vermiyor. Video ya da Fotoğraflar kaynağını kullanın. Sayfa kendi sitenizde açıldığında canlı kamera çalışır.", "Live camera access is not available in this view. Use Video or Photos instead. Live camera works when this page is opened on your own site.", "In dieser Ansicht ist kein Live-Kamerazugriff möglich. Verwenden Sie stattdessen Video oder Fotos. Die Live-Kamera funktioniert, wenn Sie diese Seite auf Ihrer eigenen Website öffnen."],
    ["fotoğraf seçildi; çekim zamanına göre sırayla işlenir (en fazla 60).", "photos selected; processed in capture-time order (up to 60).", "Fotos ausgewählt; sie werden nach Aufnahmezeit sortiert verarbeitet (maximal 60)."],
    ["Kamera EXIF bilgisi bulunamadı", "No camera EXIF information found", "Keine Kamera-EXIF-Informationen gefunden"],
    ["EXIF bilgisi var, ancak tanınan bir kamera modeli bulunamadı.", "EXIF data exists, but no recognized camera model was found.", "EXIF-Daten sind vorhanden, aber es wurde kein bekanntes Kameramodell gefunden."],
    ["Eski AI inceleme kaydı; fotoğraf metadata bilgisi saklanmadığından burada gösterilemiyor.", "Legacy AI review record; photo metadata was not saved and cannot be shown here.", "Älterer KI-Prüfeintrag; die Fotometadaten wurden nicht gespeichert und können hier nicht angezeigt werden."],
    ["Süt ürünleri soğuk zincirde saklanmalı ve soğuk teslim edilmelidir.", "Dairy products must be stored and delivered under refrigeration.", "Milchprodukte müssen gekühlt gelagert und gekühlt geliefert werden."],
    ["Taze balık buzda ya da soğuk zincirde saklanmalı ve tutulduğu gün teslim edilmelidir.", "Fresh fish must be kept on ice or refrigerated and delivered on the day it was caught.", "Frischer Fisch muss auf Eis oder gekühlt gelagert und am Fangtag geliefert werden."],
    ["Bu ürün çiftçiden teslim alınır; tarladan toplama seçeneği sunulmaz.", "This product is picked up from the farmer; farm harvesting is not available.", "Dieses Produkt wird beim Landwirt abgeholt; eine Ernte auf dem Feld ist nicht möglich."],
    ["Profil kaydedildi ✓", "Profile saved ✓", "Profil gespeichert ✓"],
    ["Tarlada randevu saatleri", "Farm visit appointment times", "Termine für Hofbesuche"],
    ["Çiftçinin müsait olmadığı saatler:", "Times when the farmer is unavailable:", "Zeiten, zu denen der Landwirt nicht verfügbar ist:"],
    ["Yanıtı gönder", "Send reply", "Antwort senden"],
    ["Güven:", "Confidence:", "Sicherheit:"],
    ["Yeniden denetle ve tahmin et", "Check and estimate again", "Erneut prüfen und schätzen"],
    ["İncelenmemiş ", "Unchecked ", "Ungeprüft "],
    ["Çiftçi yüklerken denetlendi", "Checked when uploaded by the farmer", "Beim Hochladen durch den Landwirt geprüft"],
    ["Filtre modunda denetlendi", "Checked in review mode", "Im Prüfmodus geprüft"],
    ["İncele", "Review", "Prüfen"],
    ["Kayıtlı konumu sil", "Delete saved location", "Gespeicherten Standort löschen"],
    ["IPTC: yapay zekâ üretimi", "IPTC: AI-generated", "IPTC: KI-generiert"],
    ["Dosyada yapay zekâ üretimi izi var:", "The file contains signs of AI generation:", "Die Datei weist Hinweise auf KI-Erzeugung auf:"],
    ["Kamera bilgisi var:", "Camera information found:", "Kamerainformationen gefunden:"],
    ["PNG dosyası ve kamera bilgisi yok; ekran görüntüsü ya da indirilmiş görsel olabilir.", "No PNG or camera information found; this may be a screenshot or downloaded image.", "Keine PNG- oder Kamerainformationen gefunden; möglicherweise ein Screenshot oder heruntergeladenes Bild."],
    ["Dosyada kamera bilgisi yok (mesajlaşma uygulamaları da siler).", "No camera information in the file (messaging apps may remove it).", "Keine Kamerainformationen in der Datei (Messenger können sie entfernen)."],
    ["Aynı fotoğraf şu ilanda da kullanılıyor:", "The same photo is also used in this listing:", "Dasselbe Foto wird auch in diesem Angebot verwendet:"],
    ["Aynı fotoğraf başka bir çiftçinin ilanında da kullanılmış:", "The same photo was also used in another farmer’s listing:", "Dasselbe Foto wurde auch im Angebot eines anderen Landwirts verwendet:"],
    ["Aynı fotoğraf başka bir ilanınızda da kullanılmış:", "The same photo was also used in another one of your listings:", "Dasselbe Foto wurde auch in einem Ihrer anderen Angebote verwendet:"],
    ["Görüntü büyük olasılıkla yapay zekâ üretimi (", "The image is likely AI-generated (", "Das Bild wurde wahrscheinlich von KI erzeugt ("],
    ["Görüntüde yapay zekâ üretimi şüphesi var (", "The image may be AI-generated (", "Das Bild könnte von KI erzeugt worden sein ("],
    ["Ekran görüntüsü ya da ekrandan çekilmiş fotoğraf.", "Screenshot or photo taken from a screen.", "Screenshot oder von einem Bildschirm abfotografiert."],
    ["Fotoğraftaki ürün (", "Product in the photo (", "Produkt auf dem Foto ("],
    ["Görünen miktar, ilandaki ", "Visible quantity, listing says ", "Sichtbare Menge, im Angebot steht "],
    ["Yapay zekâ incelemesi yapılamadı; yalnızca dosya ve görüntü ölçümleri kullanıldı.", "AI analysis was unavailable; only file and image measurements were used.", "KI-Analyse nicht verfügbar; es wurden nur Datei- und Bildmesswerte verwendet."],
    ["Konum alınamadı.", "Could not get location.", "Standort konnte nicht abgerufen werden."],
    ["Hesap silinemedi. Supabase silme işlevinin kurulu olduğunu ve bağlantınızı denetleyin.", "Could not delete the account. Check that the Supabase deletion function is installed and verify your connection.", "Konto konnte nicht gelöscht werden. Prüfen Sie, ob die Supabase-Löschfunktion eingerichtet ist und die Verbindung funktioniert."],
    ["Hesabınız silindi; cihazdaki bazı profil bilgileri temizlenemedi.", "Your account was deleted, but some profile information could not be cleared from this device.", "Ihr Konto wurde gelöscht, aber einige Profilinformationen konnten nicht von diesem Gerät entfernt werden."],
    ["Hesap oluşturulamadı. Bağlantınızı ve Supabase ayarlarını denetleyin.", "Could not create account. Check your connection and Supabase settings.", "Konto konnte nicht erstellt werden. Prüfen Sie Ihre Verbindung und die Supabase-Einstellungen."],
    ["Saniye sonra tekrar deneyin.", "seconds before trying again.", "Sekunden, bevor Sie es erneut versuchen."],
    ["Şifre güncellenemedi:", "Could not update password:", "Passwort konnte nicht aktualisiert werden:"],
    ["E-posta gönderildiyse şifre sıfırlama bağlantısı yakında ulaşır.", "If the email was sent, the password reset link should arrive shortly.", "Falls die E-Mail gesendet wurde, sollte der Link zum Zurücksetzen des Passworts in Kürze eintreffen."],
    ["Çatallı ve kıvrık, tadı aynı.", "Forked and crooked, same taste.", "Krumm und verzweigt, gleicher Geschmack."],
    ["Dalında kızardı, boyları farklı.", "Vine-ripened, in mixed sizes.", "Am Strauch gereift, verschieden groß."],
    ["Fotoğraf denetlendi", "Photo checked", "Foto geprüft"],
    ["Çiftçiyseniz", "If you farm", "Für Landwirte"],
    ["Alıcıysanız", "If you buy", "Für Käufer"],
    ["Ürününüzü ekleyin", "Add your produce", "Produkt hinzufügen"],
    ["Saatlerinizi belirleyin", "Set your hours", "Zeiten festlegen"],
    ["Siparişleri yönetin", "Manage orders", "Bestellungen verwalten"],
    ["Randevu saatlerini siz seçersiniz", "You choose the visiting hours", "Sie bestimmen die Besuchszeiten"],
    ["Denemek için bir saate dokunun.", "Tap an hour to try it.", "Tippen Sie zum Ausprobieren auf eine Uhrzeit."],
    ["saat randevuya açık", "hours open for visits", "Zeiten für Besuche offen"],
    ["Keşfedin", "Explore", "Entdecken"],
    ["Sepete ekleyin", "Add to basket", "In den Warenkorb legen"],
    ["Yakınınızdaki ürünleri listede ya da haritada bulun.", "Find produce near you in the list or on the map.", "Finden Sie Produkte in Ihrer Nähe in der Liste oder auf der Karte."],
    ["Aldığınız ürünü puanlayın, diğer alıcılara yol gösterin.", "Rate what you bought and help other buyers.", "Bewerten Sie Ihren Kauf und helfen Sie anderen Käufern."],
    ["Haritada bir noktaya dokunun", "Tap a point on the map", "Tippen Sie auf einen Punkt auf der Karte"],
    ["örnek", "example", "Beispiel"],
    ["Türkiye haritası", "Map of Türkiye", "Karte der Türkei"],
    ["Ana menü", "Main menu", "Hauptmenü"],
    ["İsraf azalır", "Less waste", "Weniger Verschwendung"],
    ["Aracı yok", "No middlemen", "Keine Zwischenhändler"],
    ["Güvenilir ilanlar", "Trustworthy listings", "Vertrauenswürdige Angebote"],
    ["Ürünlerin yerini haritada görün, tarlaya yol tarifi alın.", "See where produce is on the map and get directions to the field.", "Sehen Sie die Produkte auf der Karte und lassen Sie sich den Weg zum Feld zeigen."],
    ["Üç dil", "Three languages", "Drei Sprachen"],
    ["Türkçe, İngilizce ve Almanca kullanılabilir.", "Available in Turkish, English and German.", "Verfügbar auf Türkisch, Englisch und Deutsch."],
    ["Ekili tarlada çalışan kırmızı traktör", "A red tractor working in a planted field", "Ein roter Traktor bei der Arbeit auf dem Feld"],
    ["Balkabağı", "Pumpkin", "Kürbis"]
  ];

  var dictionaries = { en: Object.create(null), de: Object.create(null) };
  rows.forEach(function (row) {
    dictionaries.en[row[0]] = row[1];
    dictionaries.de[row[0]] = row[2];
  });
  var replacements = { en: [], de: [] };
  ["en", "de"].forEach(function (language) {
    Object.keys(dictionaries[language]).filter(function (key) {
      return key.length >= 12 || /[:：]\s*$/.test(key);
    }).sort(function (a, b) {
      return b.length - a.length;
    }).forEach(function (key) {
      replacements[language].push([key, dictionaries[language][key]]);
    });
  });

  var language = "tr";
  var originalTitle = document.title;
  var textOriginal = new WeakMap();
  var textTranslated = new WeakMap();
  var attributeOriginal = new WeakMap();
  var attributeTranslated = new WeakMap();
  var attributes = ["aria-label", "title", "placeholder", "alt"];

  function translate(value, selected) {
    if (selected === "tr") return value;
    var dictionary = dictionaries[selected];
    if (dictionary[value] !== undefined) return dictionary[value];
    return replacements[selected].reduce(function (result, pair) {
      return result.split(pair[0]).join(pair[1]);
    }, value);
  }

  function languageControl() {
    var existing = document.getElementById("hk-language-switcher");
    if (existing) return existing;
    var control = document.createElement("div");
    control.id = "hk-language-switcher";
    control.className = "hk-language-switcher";
    control.setAttribute("role", "group");
    control.setAttribute("aria-label", "Language");
    [["tr", "TR", "Türkçe"], ["en", "EN", "English"], ["de", "DE", "Deutsch"]].forEach(function (item) {
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = item[1];
      button.setAttribute("aria-label", item[2]);
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", function () { setLanguage(item[0]); });
      control.appendChild(button);
    });

    var style = document.createElement("style");
    style.textContent = ".hk-language-switcher{display:flex;align-items:center;gap:4px;flex:none;z-index:9999}.hk-language-switcher button{border:1px solid var(--bd,#e4e0d2);background:var(--card,#fff);color:var(--tx,#1f2a1d);border-radius:8px;padding:5px 8px;font:inherit;font-size:12px;line-height:1.2;cursor:pointer}.hk-language-switcher button.on{background:var(--pr,#2f7d32);color:var(--prt,#fff);border-color:var(--pr,#2f7d32);font-weight:700}.hk-language-switcher.fixed{position:fixed;top:max(10px,env(safe-area-inset-top));right:16px}";
    document.head.appendChild(style);

    var header = document.querySelector("body > header");
    if (header) {
      var themeButton = header.querySelector("#lkbtn");
      var controls = themeButton && themeButton.parentElement;
      if (controls) controls.insertBefore(control, controls.firstChild);
      else {
        control.classList.add("fixed");
        document.body.appendChild(control);
      }
    } else {
      var topBar = document.querySelector(".itop");
      if (topBar) topBar.appendChild(control);
      else {
        control.classList.add("fixed");
        document.body.appendChild(control);
      }
    }
    return control;
  }

  function applyText(node) {
    var current = node.data;
    var previous = textTranslated.get(node);
    if (previous !== undefined && current === previous) current = textOriginal.get(node);
    else textOriginal.set(node, current);
    var output = translate(current, language);
    if (output !== node.data) node.data = output;
    textTranslated.set(node, output);
  }

  function applyAttributes(element) {
    var originals = attributeOriginal.get(element) || Object.create(null);
    var translated = attributeTranslated.get(element) || Object.create(null);
    attributes.forEach(function (name) {
      if (!element.hasAttribute(name)) return;
      var current = element.getAttribute(name);
      var original = translated[name] === current ? originals[name] : current;
      originals[name] = original;
      var output = translate(original, language);
      if (output !== current) element.setAttribute(name, output);
      translated[name] = output;
    });
    attributeOriginal.set(element, originals);
    attributeTranslated.set(element, translated);
  }

  function applyTranslations(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      applyText(root);
      return;
    }
    if (root.nodeType === 1) applyAttributes(root);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var parent = node.parentElement;
        if (!parent || parent.closest("script,style,noscript,textarea,#hk-language-switcher")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(applyText);
    if (root.querySelectorAll) {
      root.querySelectorAll("*").forEach(applyAttributes);
    }
  }

  function updateControl() {
    var control = languageControl();
    control.querySelectorAll("button").forEach(function (button) {
      var active = button.textContent.toLowerCase() === language;
      button.classList.toggle("on", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    control.setAttribute("aria-label", language === "tr" ? "Dil" : "Language");
  }

  function setLanguage(next) {
    if (next !== "tr" && next !== "en" && next !== "de") return;
    language = next;
    try { localStorage.setItem("hk_language", language); }
    catch (error) { console.warn("Could not save language preference.", error); }
    document.documentElement.lang = language;
    document.title = translate(originalTitle, language);
    var description = document.querySelector('meta[name="description"]');
    if (description) {
      var original = description.getAttribute("data-hk-original") || description.content;
      description.setAttribute("data-hk-original", original);
      description.content = translate(original, language);
    }
    applyTranslations(document.body);
    updateControl();
  }

  try {
    var saved = localStorage.getItem("hk_language");
    if (saved === "tr" || saved === "en" || saved === "de") language = saved;
  } catch (error) {
    console.warn("Could not read saved language preference.", error);
  }

  window.hkTranslate = function (value) { return translate(String(value), language); };
  window.hkSetLanguage = setLanguage;
  window.hkTranslateDom = function () { applyTranslations(document.body); };
  window.hkLocale = function () {
    return language === "en" ? "en-US" : language === "de" ? "de-DE" : "tr-TR";
  };

  document.documentElement.lang = language;
  document.title = translate(originalTitle, language);
  var description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute("data-hk-original", description.content);
    description.content = translate(description.content, language);
  }
  updateControl();
  applyTranslations(document.body);

  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.type === "characterData") applyText(mutation.target);
      else if (mutation.type === "attributes") applyAttributes(mutation.target);
      else mutation.addedNodes.forEach(function (node) {
        if (node.nodeType === 1 || node.nodeType === 3) applyTranslations(node);
      });
    });
  });
  observer.observe(document.body, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: attributes });
})();
