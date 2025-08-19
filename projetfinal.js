import javax.swing.*;
import java.awt.*;

public class DormiFlexUI {

    public static void main(String[] args) {
        SwingUtilities.invokeLater(DormiFlexUI::createAndShowGUI);
    }

    public static void createAndShowGUI() {
    
        JFrame frame = new JFrame("DormiFlex");
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setSize(800, 700);
        frame.setLocationRelativeTo(null);
        frame.setLayout(new BorderLayout());
        frame.getContentPane().setBackground(new Color(0xf5f8fa));

        JPanel navBar = new JPanel();
        navBar.setBackground(new Color(0x0a3d62));
        navBar.setLayout(new FlowLayout(FlowLayout.LEFT, 20, 15));
        navBar.setBorder(BorderFactory.createEmptyBorder(10, 30, 10, 30));

        JLabel brandLabel = createNavLink("DormiFlex");
        JLabel homeLabel = createNavLink("Home");

        navBar.add(brandLabel);
        navBar.add(homeLabel);

        JPanel hero = new JPanel();
        hero.setLayout(new BoxLayout(hero, BoxLayout.Y_AXIS));
        hero.setBackground(new GradientPaintPanel().getBackground());
        hero.setBorder(BorderFactory.createCompoundBorder(
            BorderFactory.createEmptyBorder(20, 20, 20, 20),
            BorderFactory.createLineBorder(Color.LIGHT_GRAY, 1)
        ));
        hero.setBackground(new Color(0xdfe6e9));
        hero.setBorder(BorderFactory.createEmptyBorder(40, 40, 40, 40));

        JLabel title = new JLabel("Breathe Better. Sleep Deeper.");
        title.setFont(new Font("Segoe UI", Font.BOLD, 28));
        title.setForeground(new Color(0x0a3d62));
        title.setAlignmentX(Component.LEFT_ALIGNMENT);
        hero.add(title);

        hero.add(Box.createRigidArea(new Dimension(0, 20)));

        JLabel p1 = createParagraph("• Reduces snoring and sleep apnea symptoms: Mouth taping encourages nasal breathing...");
        JLabel p2 = createParagraph("• Improves sleep quality and morning hydration: Nasal breathing while taped...");

        hero.add(p1);
        hero.add(Box.createRigidArea(new Dimension(0, 10)));
        hero.add(p2);

        JPanel searchPanel = new JPanel();
        searchPanel.setLayout(new FlowLayout(FlowLayout.CENTER));
        searchPanel.setOpaque(false);
        JTextField searchField = new JTextField(20);
        searchField.setFont(new Font("Segoe UI", Font.PLAIN, 16));
        searchField.setBorder(BorderFactory.createCompoundBorder(
            BorderFactory.createLineBorder(new Color(0x0a3d62), 2),
            BorderFactory.createEmptyBorder(5, 10, 5, 10)
        ));
        JButton searchButton = new JButton("🔍");
        searchButton.setBackground(new Color(0x0a3d62));
        searchButton.setForeground(Color.WHITE);
        searchButton.setFocusPainted(false);
        searchButton.setBorder(BorderFactory.createLineBorder(new Color(0x0a3d62), 2));

        searchPanel.add(searchField);
        searchPanel.add(searchButton);
 ---
        ImageIcon imageIcon = new ImageIcon("1.jpeg"); 
        JLabel imageLabel = new JLabel(imageIcon);
        imageLabel.setBorder(BorderFactory.createEmptyBorder(30, 0, 30, 0));
        imageLabel.setHorizontalAlignment(SwingConstants.CENTER);

     
        JLabel footerHeading = new JLabel("Improve your sleep today", SwingConstants.CENTER);
        footerHeading.setFont(new Font("Segoe UI", Font.BOLD, 22));
        footerHeading.setForeground(new Color(0x0984e3));

        JPanel centerPanel = new JPanel();
        centerPanel.setLayout(new BoxLayout(centerPanel, BoxLayout.Y_AXIS));
        centerPanel.setBackground(new Color(0xf5f8fa));
        centerPanel.add(hero);
        centerPanel.add(Box.createRigidArea(new Dimension(0, 30)));
        centerPanel.add(searchPanel);
        centerPanel.add(imageLabel);
        centerPanel.add(footerHeading);

        frame.add(navBar, BorderLayout.NORTH);
        frame.add(centerPanel, BorderLayout.CENTER);

        frame.setVisible(true);
    }

    private static JLabel createNavLink(String text) {
        JLabel label = new JLabel(text);
        label.setForeground(Color.WHITE);
        label.setFont(new Font("Segoe UI", Font.BOLD, 18));
        return label;
    }

    private static JLabel createParagraph(String text) {
        JLabel label = new JLabel("<html><p style='width:600px'>" + text + "</p></html>");
        label.setFont(new Font("Segoe UI", Font.PLAIN, 14));
        label.setForeground(new Color(0x2d3436));
        label.setAlignmentX(Component.LEFT_ALIGNMENT);
        return label;
    }
}
