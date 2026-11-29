<?php
/**
 * Database Connection Helper using PDO
 * 
 * Usage:
 * require_once __DIR__ . '/db.php';
 * $pdo = getDB();
 */

class Database
{
    private static ?PDO $instance = null;

    // Configuration - Adjust these values to match your MySQL setup
    private const HOST = 'localhost';
    private const DBNAME = 'lamp_test';   // The database we created earlier
    private const USER = 'admin';          // Or your specific DB user
    private const PASS = 'password'; // Your MySQL password
    private const CHARSET = 'utf8mb4';

    /**
     * Get the singleton instance of the PDO connection
     */
    public static function getInstance(): PDO
    {
        if (self::$instance === null) {
            try {
                $dsn = sprintf(
                    "mysql:host=%s;dbname=%s;charset=%s",
                    self::HOST,
                    self::DBNAME,
                    self::CHARSET
                );

                $options = [
                    // Throw exceptions on errors (best for debugging)
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,

                    // Return results as associative arrays (default)
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,

                    // Disable emulated prepares (better security/performance with real MySQL)
                    PDO::ATTR_EMULATE_PREPARES => false,
                ];

                self::$instance = new PDO($dsn, self::USER, self::PASS, $options);

            } catch (PDOException $e) {
                // In production, log this error instead of exposing it
                error_log("Database Connection Error: " . $e->getMessage());
                throw $e;
            }
        }

        return self::$instance;
    }
}

/**
 * Global helper function to easily access the DB
 */
function getDB(): PDO
{
    return Database::getInstance();
}
?>