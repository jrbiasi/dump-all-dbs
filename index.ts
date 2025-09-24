import { spawn } from 'child_process'
import fs from 'fs'
import mysql from 'mysql2'
import path from 'path'

interface DatabaseRow {
  Database: string
}

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  port: 3306,
})

async function getDatabases(): Promise<string[]> {
  return new Promise((resolve, reject) => {
    connection.query('SHOW DATABASES', (err: any, results: DatabaseRow[]) => {
      if (err) return reject(err)

      const databases = results
        .map((db: DatabaseRow) => db.Database)
        .filter(
          (db: string) =>
            db !== 'information_schema' &&
            db !== 'mysql' &&
            db !== 'performance_schema'
        )

      resolve(databases)
    })
  })
}

async function backupDatabase(dbName: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const filePath = path.join(__dirname, 'backups', `${dbName}.sql`)

    if (!fs.existsSync(path.dirname(filePath))) {
      fs.mkdirSync(path.dirname(filePath), { recursive: true })
    }

    const dumpCommand = spawn('mysqldump', [
      '-u',
      'root',
      '--skip-lock-tables',
      '--no-tablespaces',
      dbName,
    ])

    const writeStream = fs.createWriteStream(filePath)

    dumpCommand.stdout.pipe(writeStream)

    dumpCommand.stderr.on('data', (data) => {
      console.error(`Erro no mysqldump: ${data}`)
    })

    dumpCommand.on('close', (code) => {
      if (code === 0) {
        console.log(`Backup do banco de dados ${dbName} concluído.`)
        resolve()
      } else {
        reject(new Error(`mysqldump falhou com código ${code}`))
      }
    })
  })
}

async function backupAllDatabases() {
  try {
    const databases = await getDatabases()
    for (const db of databases) {
      await backupDatabase(db)
    }

    console.log('Backup de todos os bancos de dados concluído com sucesso.')
  } catch (error) {
    console.error('Erro ao realizar o backup:', error)
  } finally {
    connection.end()
  }
}

backupAllDatabases()
