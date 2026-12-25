// Lab fixture: application code with hard-coded cryptographic choices
import java.security.*;
import javax.crypto.Cipher;

public class TokenService {
    public KeyPair newKeyPair() throws Exception {
        KeyPairGenerator g = KeyPairGenerator.getInstance("EC");
        g.initialize(256);
        return g.generateKeyPair();
    }
    public byte[] seal(byte[] data, Key k) throws Exception {
        Cipher c = Cipher.getInstance("DESede/CBC/PKCS5Padding");
        c.init(Cipher.ENCRYPT_MODE, k);
        return c.doFinal(data);
    }
}
